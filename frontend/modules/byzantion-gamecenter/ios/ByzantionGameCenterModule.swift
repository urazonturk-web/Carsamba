import ExpoModulesCore
import GameKit
import UIKit
import WeatherKit
import CoreLocation
import StoreKit

// Dismisses the Game Center sheet when the player taps Done.
final class GameCenterDismisser: NSObject, GKGameCenterControllerDelegate {
  static let shared = GameCenterDismisser()
  func gameCenterViewControllerDidFinish(_ gameCenterViewController: GKGameCenterViewController) {
    gameCenterViewController.dismiss(animated: true)
  }
}

// MEYDAN OKUMA · ARKADAŞ (2026-11-16): Game Center sıra tabanlı maçı (GKTurnBasedMatch).
// Meydan okuyan: arkadaşını Apple'ın ekranında seçer; maça harita tohumu + skoru yazıp sırayı arkadaşa verir.
// Arkadaş: bildirimle oyuna gelir, aynı haritayı oynar, skorunu yazıp maçı bitirir; meydan okuyana sonuç gider.
final class TurnMatchmakerDelegate: NSObject, GKTurnBasedMatchmakerViewControllerDelegate {
  weak var module: ByzantionGameCenterModule?
  func turnBasedMatchmakerViewControllerWasCancelled(_ viewController: GKTurnBasedMatchmakerViewController) {
    viewController.dismiss(animated: true)
    module?.finishPendingSend(["status": "cancelled"])
  }
  func turnBasedMatchmakerViewController(_ viewController: GKTurnBasedMatchmakerViewController, didFailWithError error: Error) {
    viewController.dismiss(animated: true)
    module?.finishPendingSend(["status": "error", "message": error.localizedDescription])
  }
}

final class TurnListener: NSObject, GKLocalPlayerListener {
  weak var module: ByzantionGameCenterModule?
  func player(_ player: GKPlayer, receivedTurnEventFor match: GKTurnBasedMatch, didBecomeActive: Bool) {
    module?.handleTurnEvent(match)
  }
  func player(_ player: GKPlayer, matchEnded match: GKTurnBasedMatch) {
    module?.handleMatchEnded(match)
  }
  // CANLI YARIŞ: arkadaşın gerçek zamanlı davetini kabul edince Apple'ın eşleşme ekranı açılır.
  func player(_ player: GKPlayer, didAccept invite: GKInvite) {
    DispatchQueue.main.async { self.module?.handleInvite(invite) }
  }
}

// CANLI YARIŞ 2. aşama (2026-11-29): Game Center gerçek zamanlı maç (GKMatch).
// Eşleşme ekranı (arkadaş daveti) ve maç olayları. Tüm çağrılar ana kuyruğa alınır.
final class RealMatchHandler: NSObject, GKMatchmakerViewControllerDelegate, GKMatchDelegate {
  weak var module: ByzantionGameCenterModule?
  func matchmakerViewControllerWasCancelled(_ viewController: GKMatchmakerViewController) {
    DispatchQueue.main.async {
      viewController.dismiss(animated: true)
      self.module?.findFinished(["status": "cancelled"])
    }
  }
  func matchmakerViewController(_ viewController: GKMatchmakerViewController, didFailWithError error: Error) {
    DispatchQueue.main.async {
      viewController.dismiss(animated: true)
      self.module?.findFinished(["status": "error", "message": error.localizedDescription])
    }
  }
  func matchmakerViewController(_ viewController: GKMatchmakerViewController, didFind match: GKMatch) {
    DispatchQueue.main.async {
      viewController.dismiss(animated: true)
      self.module?.matchReady(match)
    }
  }
  func match(_ match: GKMatch, didReceive data: Data, fromRemotePlayer player: GKPlayer) {
    let id = player.gamePlayerID
    DispatchQueue.main.async { self.module?.matchData(match, data, id) }
  }
  func match(_ match: GKMatch, player: GKPlayer, didChange state: GKPlayerConnectionState) {
    let id = player.gamePlayerID
    DispatchQueue.main.async { self.module?.matchPlayerState(match, id, state) }
  }
  func match(_ match: GKMatch, didFailWithError error: Error?) {
    let msg = error?.localizedDescription ?? "match"
    DispatchQueue.main.async { self.module?.matchFailed(match, msg) }
  }
  // CANLI-COKME (29.11, build 9): yeniden davet açıkken GKMatch kapatılınca Apple'ın
  // conditionallyReinvitePlayer bloğu serbest kalmış maça dokunup çöküyordu (EXC_BAD_ACCESS).
  // Kopma zaten "Rakip ayrıldı" ile bitiyor; yeniden davet kapalı.
  func match(_ match: GKMatch, shouldReinviteDisconnectedPlayer player: GKPlayer) -> Bool {
    return false
  }
}

public class ByzantionGameCenterModule: Module {
  private var pendingAuth: [Promise] = []
  private var handlerInstalled = false
  private var authAnswered = false
  private let matchmakerDelegate = TurnMatchmakerDelegate()
  private let turnListener = TurnListener()
  private var listenerRegistered = false
  private var pendingSend: (promise: Promise, payload: [String: Any])?
  private weak var matchmakerVC: UIViewController?
  private var friendCache: [String: GKPlayer] = [:]
  // CANLI YARIŞ (GKMatch)
  private let realHandler = RealMatchHandler()
  private var realMatch: GKMatch?
  private var waitingReady: GKMatch?
  private var pendingFind: Promise?
  private var findToken = 0
  private var findTimeout: DispatchWorkItem?
  private weak var realVC: UIViewController?
  // Deneme kurulumu yalnız simülatör. TestFlight ayrılmaz: App Review de sandbox makbuzuyla kurar,
  // inceleyici deneme yollarını (TestFlight bağlantısı, deneme havası) görmemeli.
  static let denemeKurulumu: Bool = {
    #if targetEnvironment(simulator)
    return true
    #else
    return false
    #endif
  }()
  private var realPlayerGroup: Int { Self.denemeKurulumu ? 9001 : 0 }

  private func isLocal(_ p: GKTurnBasedParticipant?) -> Bool {
    guard let id = p?.player?.gamePlayerID else { return false }
    return id == GKLocalPlayer.local.gamePlayerID
  }

  private func decode(_ data: Data?) -> [String: Any]? {
    guard let d = data, !d.isEmpty, let obj = try? JSONSerialization.jsonObject(with: d) as? [String: Any] else { return nil }
    return obj
  }

  private func registerListenerIfNeeded() {
    if listenerRegistered || !GKLocalPlayer.local.isAuthenticated { return }
    listenerRegistered = true
    matchmakerDelegate.module = self
    turnListener.module = self
    realHandler.module = self
    GKLocalPlayer.local.register(turnListener)
  }

  func finishPendingSend(_ result: [String: Any]) {
    if let ps = pendingSend {
      pendingSend = nil
      ps.promise.resolve(result)
    }
  }

  private func challengeInfo(_ match: GKTurnBasedMatch, _ data: [String: Any]) -> [String: Any] {
    var info = data
    info["matchID"] = match.matchID
    return info
  }

  func handleTurnEvent(_ match: GKTurnBasedMatch) {
    let data = decode(match.matchData)
    // Yeni kurulan maç ve gönderilmeyi bekleyen meydan okuma: veriyi yaz, sırayı arkadaşa ver.
    if data == nil, isLocal(match.currentParticipant), let ps = pendingSend {
      let others = match.participants.filter { !isLocal($0) }
      guard let payloadData = try? JSONSerialization.data(withJSONObject: ps.payload) else {
        finishPendingSend(["status": "error", "message": "encode"])
        return
      }
      match.endTurn(withNextParticipants: others, turnTimeout: GKTurnTimeoutDefault, match: payloadData) { error in
        DispatchQueue.main.async {
          self.matchmakerVC?.dismiss(animated: true)
          if let error = error {
            self.finishPendingSend(["status": "error", "message": error.localizedDescription])
          } else {
            self.finishPendingSend(["status": "sent", "matchID": match.matchID])
          }
        }
      }
      return
    }
    // Arkadaştan gelen meydan okuma: sıra bizde ve veri var.
    if let d = data, match.status == .open, isLocal(match.currentParticipant), d["reply"] == nil {
      sendEvent("onChallenge", challengeInfo(match, d))
    }
  }

  func handleMatchEnded(_ match: GKTurnBasedMatch) {
    if let d = decode(match.matchData), d["reply"] != nil {
      sendEvent("onChallengeResult", challengeInfo(match, d))
    }
  }

  // ---- CANLI YARIŞ yardımcıları (hepsi ana kuyrukta çağrılır) ----
  private func realRequest() -> GKMatchRequest {
    let r = GKMatchRequest()
    r.minPlayers = 2
    r.maxPlayers = 2
    r.playerGroup = realPlayerGroup
    r.inviteMessage = "Byzantion'da canlı yarış: 25. kuleye ilk varan kazanır!"
    return r
  }

  private func matchInfo(_ m: GKMatch) -> [String: Any] {
    return [
      "status": "found",
      "localId": GKLocalPlayer.local.gamePlayerID,
      "players": m.players.map { ["id": $0.gamePlayerID, "name": $0.displayName] },
    ]
  }

  func findFinished(_ result: [String: Any]) {
    findTimeout?.cancel()
    findTimeout = nil
    if let p = pendingFind {
      pendingFind = nil
      p.resolve(result)
    }
  }

  // Kapatılan maçlar 60 sn daha tutulur: Game Center arka plan geri çağrıları serbest kalmış nesneye dokunmasın.
  private var droppedMatches: [GKMatch] = []
  private func dropMatch(_ m: GKMatch?) {
    guard let m = m else { return }
    m.delegate = nil
    m.disconnect()
    droppedMatches.append(m)
    DispatchQueue.main.asyncAfter(deadline: .now() + 60) { [weak self] in
      guard let self = self else { return }
      if let i = self.droppedMatches.firstIndex(where: { $0 === m }) { self.droppedMatches.remove(at: i) }
    }
  }

  func matchReady(_ m: GKMatch) {
    if let old = realMatch, old !== m { dropMatch(old) }
    realMatch = m
    m.delegate = realHandler
    if m.expectedPlayerCount == 0 { deliverFound(m) } else { waitingReady = m }
  }

  private func deliverFound(_ m: GKMatch) {
    waitingReady = nil
    let info = matchInfo(m)
    if pendingFind != nil { findFinished(info) } else { sendEvent("onMatchFound", info) }
  }

  func handleInvite(_ invite: GKInvite) {
    guard let vc = GKMatchmakerViewController(invite: invite) else { return }
    // Bekleyen arama varsa bırakılır; davet önceliklidir.
    GKMatchmaker.shared().cancel()
    findFinished(["status": "cancelled"])
    realVC?.dismiss(animated: false)
    vc.matchmakerDelegate = realHandler
    realVC = vc
    appContext?.utilities?.currentViewController()?.present(vc, animated: true)
  }

  func matchData(_ m: GKMatch, _ data: Data, _ from: String) {
    guard m === realMatch, data.count > 0, data.count <= 3000 else { return }
    sendEvent("onMatchData", ["from": from, "data": data.base64EncodedString()])
  }

  func matchPlayerState(_ m: GKMatch, _ id: String, _ state: GKPlayerConnectionState) {
    guard m === realMatch else { return }
    if state == .connected, waitingReady === m, m.expectedPlayerCount == 0 { deliverFound(m) }
    let st = state == .connected ? "connected" : state == .disconnected ? "disconnected" : "unknown"
    sendEvent("onPlayerState", ["id": id, "state": st])
  }

  func matchFailed(_ m: GKMatch, _ message: String) {
    guard m === realMatch else { return }
    sendEvent("onMatchError", ["message": message])
  }

  private func playerInfo() -> [String: Any] {
    let p = GKLocalPlayer.local
    return [
      "authenticated": p.isAuthenticated,
      "displayName": p.isAuthenticated ? p.displayName : "",
      "underage": p.isAuthenticated ? p.isUnderage : false
    ]
  }

  private func flushAuth() {
    authAnswered = true
    registerListenerIfNeeded()
    let info = playerInfo()
    let waiting = pendingAuth
    pendingAuth.removeAll()
    waiting.forEach { $0.resolve(info) }
  }

  private var storeListener: Task<Void, Never>?

  func ownedProductIDs() async -> [String] {
    var ids: [String] = []
    for await r in Transaction.currentEntitlements {
      if case .verified(let tx) = r, tx.revocationDate == nil { ids.append(tx.productID) }
    }
    return ids
  }

  func startStoreListener() {
    if storeListener != nil { return }
    storeListener = Task.detached { [weak self] in
      for await r in Transaction.updates {
        if case .verified(let tx) = r {
          await tx.finish()
          self?.sendEvent("onStoreUpdate", ["id": tx.productID, "revoked": tx.revocationDate != nil])
        }
      }
    }
  }

  public func definition() -> ModuleDefinition {
    Name("ByzantionGameCenter")

    Events("onChallenge", "onChallengeResult", "onStoreUpdate", "onMatchData", "onPlayerState", "onMatchError", "onMatchFound")

    // ---- CANLI YARIŞ (GKMatch) ----
    // Ekran Süresi / ebeveyn denetimi çok oyunculuyu kapattıysa true.
    Function("isTestBuild") { () -> Bool in
      Self.denemeKurulumu
    }

    Function("multiplayerRestricted") { () -> Bool in
      GKLocalPlayer.local.isMultiplayerGamingRestricted
    }

    // mode "invite": Apple'ın arkadaş davet ekranı (yalnız davet). mode "auto": ekransız rastgele eşleşme,
    // timeoutMs dolunca cancel(). Sonuç: {status: found|cancelled|timeout|error, players, localId}.
    AsyncFunction("findMatch") { (mode: String, timeoutMs: Double, promise: Promise) in
      guard GKLocalPlayer.local.isAuthenticated else {
        promise.resolve(["status": "error", "message": "not_signed_in"])
        return
      }
      self.registerListenerIfNeeded()
      self.findFinished(["status": "cancelled"])
      self.dropMatch(self.realMatch)
      self.realMatch = nil
      self.waitingReady = nil
      self.findToken += 1
      let token = self.findToken
      self.pendingFind = promise
      let request = self.realRequest()
      if mode == "invite" {
        guard let presenter = self.appContext?.utilities?.currentViewController(),
              let vc = GKMatchmakerViewController(matchRequest: request) else {
          self.findFinished(["status": "error", "message": "presenter"])
          return
        }
        vc.matchmakingMode = .inviteOnly
        vc.matchmakerDelegate = self.realHandler
        self.realVC = vc
        presenter.present(vc, animated: true)
        return
      }
      let work = DispatchWorkItem { [weak self] in
        guard let self = self, token == self.findToken, self.pendingFind != nil else { return }
        GKMatchmaker.shared().cancel()
        self.dropMatch(self.waitingReady)
        if self.waitingReady === self.realMatch { self.realMatch = nil }
        self.waitingReady = nil
        self.findFinished(["status": "timeout"])
      }
      self.findTimeout = work
      DispatchQueue.main.asyncAfter(deadline: .now() + max(1, timeoutMs) / 1000.0, execute: work)
      GKMatchmaker.shared().findMatch(for: request) { match, error in
        DispatchQueue.main.async {
          guard token == self.findToken, self.pendingFind != nil else {
            self.dropMatch(match)
            return
          }
          if let m = match {
            self.matchReady(m)
          } else {
            let ns = error as NSError?
            let cancelled = ns?.domain == GKErrorDomain && ns?.code == GKError.Code.cancelled.rawValue
            self.findFinished(cancelled ? ["status": "cancelled"] : ["status": "error", "message": error?.localizedDescription ?? "match"])
          }
        }
      }
    }.runOnQueue(.main)

    AsyncFunction("cancelFind") { (promise: Promise) in
      self.findToken += 1
      GKMatchmaker.shared().cancel()
      self.realVC?.dismiss(animated: true)
      self.realVC = nil
      if let w = self.waitingReady {
        self.dropMatch(w)
        if w === self.realMatch { self.realMatch = nil }
      }
      self.waitingReady = nil
      self.findFinished(["status": "cancelled"])
      promise.resolve(true)
    }.runOnQueue(.main)

    // Tüm oyunculara gönderir (2 kişilik maç). Ana kuyrukta sırayla gider.
    AsyncFunction("sendData") { (base64: String, reliable: Bool, promise: Promise) in
      guard let m = self.realMatch, let data = Data(base64Encoded: base64), data.count <= 3000 else {
        promise.resolve(false)
        return
      }
      do {
        try m.sendData(toAllPlayers: data, with: reliable ? .reliable : .unreliable)
        promise.resolve(true)
      } catch {
        promise.resolve(false)
      }
    }.runOnQueue(.main)

    AsyncFunction("disconnect") { (promise: Promise) in
      self.dropMatch(self.realMatch)
      self.realMatch = nil
      self.waitingReady = nil
      promise.resolve(true)
    }.runOnQueue(.main)

    // CAY (2026-11-25, kullanıcı: "Ara yol (çayla çık)" -> "Evet, 2 çizimle"): "Amcaya çay ısmarla",
    // StoreKit 2, kalıcı (tüketilmeyen) üç ürün. Apple'ın kendi ödeme sayfası; biz kart/para görmeyiz.
    OnCreate {
      self.startStoreListener()
    }

    // PUAN İSTE (2026-12-12): Apple'ın kendi puan penceresi. Apple yılda en çok 3 kez gösterir, TestFlight'ta
    // hiç göstermez, ne zaman gösterileceğine kendisi karar verir; bu yüzden sonuç "istendi" demektir, "gösterildi" değil.
    AsyncFunction("requestReview") { (promise: Promise) in
      DispatchQueue.main.async {
        let scene = UIApplication.shared.connectedScenes
          .compactMap { $0 as? UIWindowScene }
          .first { $0.activationState == .foregroundActive }
        guard let scene else { promise.resolve(false); return }
        AppStore.requestReview(in: scene)
        promise.resolve(true)
      }
    }

    // Ekran Süresi vb. ile satın alma kapalıysa false (HIG: mağazayı gösterme ya da nedenini söyle).
    Function("storeCanPay") { () -> Bool in
      AppStore.canMakePayments
    }

    AsyncFunction("storeProducts") { (ids: [String], promise: Promise) in
      Task {
        do {
          let products = try await Product.products(for: ids)
          promise.resolve(products.map { ["id": $0.id, "price": $0.displayPrice, "name": $0.displayName] })
        } catch {
          promise.resolve([[String: Any]]())
        }
      }
    }

    AsyncFunction("storePurchase") { (id: String, promise: Promise) in
      Task {
        do {
          guard let product = try await Product.products(for: [id]).first else {
            promise.resolve(["status": "error", "message": "no_product"]); return
          }
          let result = try await product.purchase()
          switch result {
          case .success(let verification):
            if case .verified(let tx) = verification {
              await tx.finish()
              promise.resolve(["status": "purchased", "id": tx.productID])
            } else {
              promise.resolve(["status": "error", "message": "unverified"])
            }
          case .userCancelled:
            promise.resolve(["status": "cancelled"])
          case .pending:
            promise.resolve(["status": "pending"])
          @unknown default:
            promise.resolve(["status": "error", "message": "unknown"])
          }
        } catch {
          promise.resolve(["status": "error", "message": error.localizedDescription])
        }
      }
    }

    AsyncFunction("storeOwned") { (promise: Promise) in
      Task {
        promise.resolve(await self.ownedProductIDs())
      }
    }

    AsyncFunction("storeRestore") { (promise: Promise) in
      Task {
        // Ağ yok / giriş iptal: boş liste dönmesin, JS "olmadı" desin (boş liste satın alınanları silerdi).
        do { try await AppStore.sync() } catch { promise.reject("E_RESTORE", error.localizedDescription); return }
        promise.resolve(await self.ownedProductIDs())
      }
    }

    // Arkadaş seçme ekranını açar; seçilince maça {seed, score, from} yazılır ve sıra arkadaşa geçer.
    AsyncFunction("challengeFriend") { (seed: Double, score: Int, from: String, promise: Promise) in
      guard GKLocalPlayer.local.isAuthenticated, let presenter = self.appContext?.utilities?.currentViewController() else {
        promise.resolve(["status": "not_signed_in"])
        return
      }
      self.registerListenerIfNeeded()
      self.finishPendingSend(["status": "replaced"])
      self.pendingSend = (promise, ["v": 1, "seed": seed, "score": score, "from": from])
      let request = GKMatchRequest()
      request.minPlayers = 2
      request.maxPlayers = 2
      request.inviteMessage = "Byzantion'da beni geç! \(score) puan yaptım."
      let vc = GKTurnBasedMatchmakerViewController(matchRequest: request)
      vc.showExistingMatches = false
      // Kullanıcı (video 15-09-26): "Otomatik Eşleşme" kalksın -> yalnız arkadaş daveti, yabancıyla eşleşme yok.
      vc.matchmakingMode = .inviteOnly
      vc.turnBasedMatchmakerDelegate = self.matchmakerDelegate
      self.matchmakerVC = vc
      presenter.present(vc, animated: true)
    }.runOnQueue(.main)

    // Kullanıcı: "meydan okumada direk arkadaş listesi açılmalı" -> kendi listemiz.
    // Game Center arkadaşlarını yükler (ilk seferde iOS izin sorar).
    AsyncFunction("loadFriends") { (leaderboardId: String, promise: Promise) in
      guard GKLocalPlayer.local.isAuthenticated else {
        promise.resolve(["status": "not_signed_in", "friends": []])
        return
      }
      // Kullanıcı videosu 15-26: Rekor tablosunda 2 arkadaş var ama loadFriends boş döndü
      // (Apple yalnız oyuna arkadaş izni vermiş arkadaşları verir). Bu yüzden üç kaynak birleşir:
      // 1) loadFriends  2) Rekor tablosunun arkadaş sıralaması  3) son birlikte oynananlar.
      // Kullanıcı: "ilk olarak sıralamadaki arkadaşlar çıksın, sonra diğerleri; yanlarında en yüksek puanları yazsın".
      let me = GKLocalPlayer.local.gamePlayerID
      let lock = NSLock()
      var ranked: [(rank: Int, score: Int, context: Int, player: GKPlayer)] = []
      var others: [GKPlayer] = []
      var recent: [GKPlayer] = []
      let group = DispatchGroup()
      group.enter()
      GKLocalPlayer.local.loadFriends { friends, _ in
        lock.lock(); others = friends ?? []; lock.unlock()
        group.leave()
      }
      group.enter()
      GKLeaderboard.loadLeaderboards(IDs: [leaderboardId]) { boards, _ in
        guard let board = boards?.first else { group.leave(); return }
        board.loadEntries(for: .friendsOnly, timeScope: .allTime, range: NSRange(location: 1, length: 100)) { _, entries, _, _ in
          lock.lock(); ranked = (entries ?? []).map { (rank: $0.rank, score: $0.score, context: Int(clamping: $0.context), player: $0.player) }; lock.unlock()
          group.leave()
        }
      }
      group.enter()
      GKLocalPlayer.local.loadRecentPlayers { players, _ in
        lock.lock(); recent = players ?? []; lock.unlock()
        group.leave()
      }
      group.notify(queue: .main) {
        var seen = Set<String>([me])
        var list: [[String: Any]] = []
        func push(_ p: GKPlayer, _ score: Int?, _ tower: Int = 0) {
          let id = p.gamePlayerID
          guard !seen.contains(id) else { return }
          seen.insert(id)
          self.friendCache[id] = p
          var row: [String: Any] = ["id": id, "name": p.displayName, "alias": p.alias]
          if let score = score { row["score"] = score }
          // ARKADAŞ BAYRAĞI (2026-12-03): skor bağlamı = arkadaşın o skordaki en uzak kulesi.
          if tower > 0 { row["tower"] = tower }
          list.append(row)
        }
        for e in ranked.sorted(by: { $0.rank < $1.rank }) { push(e.player, e.score, e.context) }
        for p in others { push(p, nil) }
        for p in recent { push(p, nil) }
        promise.resolve(["status": "ok", "friends": list])
      }
    }

    // Seçilen arkadaşa doğrudan meydan okuma: maç kurulur, veri yazılır, sıra ona geçer.
    // HAYALET YARIŞ: race boş değilse maça yarışın zıplama kaydı (JSON metni) de yazılır.
    AsyncFunction("challengePlayer") { (playerID: String, seed: Double, score: Int, from: String, race: String, promise: Promise) in
      guard GKLocalPlayer.local.isAuthenticated, let friend = self.friendCache[playerID] else {
        promise.resolve(["status": "error", "message": "friend"])
        return
      }
      self.registerListenerIfNeeded()
      let request = GKMatchRequest()
      request.minPlayers = 2
      request.maxPlayers = 2
      request.recipients = [friend]
      request.inviteMessage = race.isEmpty ? "Byzantion'da beni geç! \(score) puan yaptım." : "Byzantion'da 2 dakikalık yarış: \(score). kuleye vardım, geç bakalım!"
      GKTurnBasedMatch.find(for: request) { match, error in
        guard let match = match else {
          promise.resolve(["status": "error", "message": error?.localizedDescription ?? "match"])
          return
        }
        var payload: [String: Any] = ["v": 1, "seed": seed, "score": score, "from": from]
        if !race.isEmpty { payload["race"] = race }
        guard let data = try? JSONSerialization.data(withJSONObject: payload) else {
          promise.resolve(["status": "error", "message": "encode"])
          return
        }
        let others = match.participants.filter { !self.isLocal($0) }
        match.endTurn(withNextParticipants: others, turnTimeout: GKTurnTimeoutDefault, match: data) { err in
          if let err = err { promise.resolve(["status": "error", "message": err.localizedDescription]) }
          else { promise.resolve(["status": "sent", "matchID": match.matchID]) }
        }
      }
    }

    // Bekleyen meydan okumalar (sıra bizde) ve bitmiş sonuçlar.
    AsyncFunction("loadChallenges") { (promise: Promise) in
      guard GKLocalPlayer.local.isAuthenticated else {
        promise.resolve(["incoming": [], "results": []])
        return
      }
      self.registerListenerIfNeeded()
      GKTurnBasedMatch.loadMatches { matches, _ in
        var incoming: [[String: Any]] = []
        var results: [[String: Any]] = []
        for m in matches ?? [] {
          guard let d = self.decode(m.matchData) else { continue }
          if m.status == .open, self.isLocal(m.currentParticipant), d["reply"] == nil {
            incoming.append(self.challengeInfo(m, d))
          } else if m.status == .ended, d["reply"] != nil {
            results.append(self.challengeInfo(m, d))
          }
        }
        promise.resolve(["incoming": incoming, "results": results])
      }
    }

    // Arkadaşın meydan okumasını oynadıktan sonra: skoru yaz, kazanan/kaybedeni işaretle, maçı bitir.
    AsyncFunction("finishChallenge") { (matchID: String, score: Int, name: String, promise: Promise) in
      GKTurnBasedMatch.load(withID: matchID) { match, error in
        guard let match = match, var d = self.decode(match.matchData) else {
          promise.resolve(["status": "error", "message": error?.localizedDescription ?? "load"])
          return
        }
        let target = (d["score"] as? Int) ?? 0
        d["reply"] = score
        d["replier"] = name
        for p in match.participants {
          let mine = self.isLocal(p)
          if score == target { p.matchOutcome = .tied }
          else if score > target { p.matchOutcome = mine ? .won : .lost }
          else { p.matchOutcome = mine ? .lost : .won }
        }
        guard let out = try? JSONSerialization.data(withJSONObject: d) else {
          promise.resolve(["status": "error", "message": "encode"])
          return
        }
        match.endMatchInTurn(withMatch: out) { err in
          if let err = err { promise.resolve(["status": "error", "message": err.localizedDescription]) }
          else { promise.resolve(["status": "done"]) }
        }
      }
    }

    // HAYALET YARIŞ: yarışı oynayan taraf sonucunu yazar. outcome: 1 = ben kazandım, -1 = kaybettim, 0 = berabere.
    AsyncFunction("finishChallengeRace") { (matchID: String, score: Int, name: String, race: String, outcome: Int, promise: Promise) in
      GKTurnBasedMatch.load(withID: matchID) { match, error in
        guard let match = match, var d = self.decode(match.matchData) else {
          promise.resolve(["status": "error", "message": error?.localizedDescription ?? "load"])
          return
        }
        d["reply"] = score
        d["replier"] = name
        d["replyRace"] = race
        for p in match.participants {
          let mine = self.isLocal(p)
          if outcome == 0 { p.matchOutcome = .tied }
          else if outcome > 0 { p.matchOutcome = mine ? .won : .lost }
          else { p.matchOutcome = mine ? .lost : .won }
        }
        guard let out = try? JSONSerialization.data(withJSONObject: d) else {
          promise.resolve(["status": "error", "message": "encode"])
          return
        }
        match.endMatchInTurn(withMatch: out) { err in
          if let err = err { promise.resolve(["status": "error", "message": err.localizedDescription]) }
          else { promise.resolve(["status": "done"]) }
        }
      }
    }

    // Görülmüş bitmiş maçı listeden kaldır (sonuç bir kez gösterilsin).
    AsyncFunction("removeChallenge") { (matchID: String, promise: Promise) in
      GKTurnBasedMatch.load(withID: matchID) { match, _ in
        guard let match = match, match.status == .ended else { promise.resolve(false); return }
        match.remove { err in promise.resolve(err == nil) }
      }
    }

    // MEYDAN OKUMA (2026-11-16): kodu panoya kopyala (yeni paket gerekmeden UIPasteboard).
    Function("copyText") { (text: String) -> Bool in
      UIPasteboard.general.string = text
      return true
    }

    Function("isAuthenticated") { () -> Bool in
      GKLocalPlayer.local.isAuthenticated
    }

    // Installs the authenticate handler once. iOS shows its own Game Center
    // sign-in sheet if needed (only when the handler hands us a controller);
    // a player who already uses Game Center gets the small "Welcome back" banner.
    // GERÇEK İSTANBUL HAVASI (2026-11-17, kullanıcı: "apple'da bir kez açıyorsak tamam"): Apple WeatherKit.
    // Sabit İstanbul koordinatı (kullanıcı konumu istenmez). JS tarafı condition'ı oyun havasına çevirir.
    AsyncFunction("istanbulWeather") { (promise: Promise) in
      Task {
        do {
          let loc = CLLocation(latitude: 41.0082, longitude: 28.9784)
          let cur = try await WeatherService.shared.weather(for: loc, including: .current)
          let attr = try? await WeatherService.shared.attribution
          promise.resolve([
            "ok": true,
            "condition": cur.condition.rawValue,
            "temp": cur.temperature.converted(to: .celsius).value,
            "windKmh": cur.wind.speed.converted(to: .kilometersPerHour).value,
            "windDir": cur.wind.direction.converted(to: .degrees).value,
            "legalUrl": attr?.legalPageURL.absoluteString ?? "https://weatherkit.apple.com/legal-attribution.html",
          ])
        } catch {
          promise.resolve(["ok": false, "message": "\(error)"])
        }
      }
    }

    // PİL = AMCANIN ŞARJI (2026-11-17): izin istemez. level 0..1 (-1 bilinmiyor), state: 1 takılı değil, 2 şarjda, 3 dolu.
    AsyncFunction("battery") { (promise: Promise) in
      let dev = UIDevice.current
      dev.isBatteryMonitoringEnabled = true
      promise.resolve(["level": Double(dev.batteryLevel), "state": dev.batteryState.rawValue])
    }.runOnQueue(.main)

    AsyncFunction("authenticate") { (promise: Promise) in
      if GKLocalPlayer.local.isAuthenticated {
        promise.resolve(self.playerInfo())
        return
      }
      // Apple, giriş reddedildikten sonra işleyiciyi yeniden çağırmaz: beklemek yerine hemen "girişsiz" dön.
      if self.authAnswered {
        promise.resolve(self.playerInfo())
        return
      }
      self.pendingAuth.append(promise)
      if self.handlerInstalled { return }
      self.handlerInstalled = true
      GKLocalPlayer.local.authenticateHandler = { [weak self] viewController, _ in
        guard let self = self else { return }
        if let vc = viewController {
          self.appContext?.utilities?.currentViewController()?.present(vc, animated: true)
          return
        }
        self.flushAuth()
      }
    }.runOnQueue(.main)

    AsyncFunction("submitScore") { (score: Int, leaderboardId: String, promise: Promise) in
      guard GKLocalPlayer.local.isAuthenticated else {
        promise.resolve(false)
        return
      }
      GKLeaderboard.submitScore(score, context: 0, player: GKLocalPlayer.local, leaderboardIDs: [leaderboardId]) { error in
        if let error = error {
          promise.reject("E_SUBMIT", error.localizedDescription)
        } else {
          promise.resolve(true)
        }
      }
    }

    // ARKADAŞ BAYRAĞI + HAFTALIK SIRALAMA (2026-12-03): tek skor birden çok tabloya,
    // bağlam (context) olarak koşunun son kulesiyle gönderilir.
    AsyncFunction("submitScoreTower") { (score: Int, tower: Int, leaderboardIds: [String], promise: Promise) in
      guard GKLocalPlayer.local.isAuthenticated else {
        promise.resolve(false)
        return
      }
      // Tablo tablo gönder: henüz açılmamış bir tablo (ör. haftalık) rekor tablosunu bozmasın.
      let group = DispatchGroup()
      let lock = NSLock()
      var ok = false
      for id in leaderboardIds {
        group.enter()
        GKLeaderboard.submitScore(score, context: max(0, tower), player: GKLocalPlayer.local, leaderboardIDs: [id]) { error in
          if error == nil { lock.lock(); ok = true; lock.unlock() }
          group.leave()
        }
      }
      group.notify(queue: .main) { promise.resolve(ok) }
    }

    // PAYLAŞIM KARTPOSTALI (2026-11-18): ekrandaki kartın dikdörtgenini (nokta, pencere koordinatı)
    // görüntü olarak alır, JPEG'e yazar ve iOS paylaşım sayfasını açar. Yeni paket gerekmez.
    AsyncFunction("shareSnapshot") { (x: Double, y: Double, w: Double, h: Double, message: String, promise: Promise) in
      guard let presenter = self.appContext?.utilities?.currentViewController(),
            let window = presenter.view.window ?? UIApplication.shared.connectedScenes
              .compactMap({ ($0 as? UIWindowScene)?.windows.first(where: { $0.isKeyWindow }) }).first else {
        promise.resolve("error")
        return
      }
      let rect = CGRect(x: x, y: y, width: w, height: h)
      let fmt = UIGraphicsImageRendererFormat()
      fmt.scale = max(2, window.screen.scale)
      let image = UIGraphicsImageRenderer(size: rect.size, format: fmt).image { _ in
        window.drawHierarchy(in: CGRect(x: -rect.minX, y: -rect.minY, width: window.bounds.width, height: window.bounds.height), afterScreenUpdates: false)
      }
      guard let data = image.jpegData(compressionQuality: 0.9) else { promise.resolve("error"); return }
      let url = FileManager.default.temporaryDirectory.appendingPathComponent("byzantion-kartpostal.jpg")
      do { try data.write(to: url, options: .atomic) } catch { promise.resolve("error"); return }
      var items: [Any] = [url]
      if !message.isEmpty { items.append(message) }
      let vc = UIActivityViewController(activityItems: items, applicationActivities: nil)
      vc.popoverPresentationController?.sourceView = presenter.view
      vc.popoverPresentationController?.sourceRect = rect
      vc.completionWithItemsHandler = { _, completed, _, _ in promise.resolve(completed ? "shared" : "cancelled") }
      presenter.present(vc, animated: true)
    }.runOnQueue(.main)

    AsyncFunction("showLeaderboard") { (leaderboardId: String, promise: Promise) in
      // KİTLENME DÜZELTMESİ (2026-11-21): iOS 26'da GKGameCenterViewController kaldırıldı; sunulunca
      // Apple'ın yeni katmanı açılıyor, boş sunulan pencere ekranda kalıp tüm dokunuşları yutuyordu
      // (video: "Liderlik Tabloları" bildirimi + oyun sonu kartı tepkisiz). iOS 18+ Apple'ın önerdiği
      // GKAccessPoint ile açılır; hiçbir pencere sunulmaz, oyun kendi ekranında kalır.
      if #available(iOS 18.0, *) {
        GKAccessPoint.shared.trigger(leaderboardID: leaderboardId, playerScope: .friendsOnly, timeScope: .allTime) {}
        promise.resolve(true)
        return
      }
      guard let presenter = self.appContext?.utilities?.currentViewController() else {
        promise.resolve(false)
        return
      }
      let vc = GKGameCenterViewController(leaderboardID: leaderboardId, playerScope: .friendsOnly, timeScope: .allTime)
      vc.gameCenterDelegate = GameCenterDismisser.shared
      presenter.present(vc, animated: true)
      promise.resolve(true)
    }.runOnQueue(.main)
  }
}
