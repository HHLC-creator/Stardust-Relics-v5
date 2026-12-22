# 《星屑遗迹》源码与符号速查索引（SYSTEM_INDEX）

> 自动生成于 2026-12-22 21:04 · 对应目录：`development-v5.9.4-preview67/src/`（共 83 个文件，28589 行）
> 用法：先在此表定位模块与函数行号，再用 `read_file(StartLine, EndLine)` 精确读取。标有 `⚠超长单行` 的行禁止整行直读。

## ⚠ 超长单行防误读清单（勿整块直读，会瞬间吃满 46KB 截断）
- `index.html:1168` (2983 chars)、`js/core/world-entry.js:1` (2179 chars)、`js/ui/inventory-legacy.js:78` (3622 chars)、`js/ui/inventory-legacy.js:79` (2284 chars)、`js/chapter3/world.js:140` (2044 chars)、`js/chapter3/lift-train-and-locks.js:496` (2032 chars)、`js/chapter2/scenes.js:1` (3266 chars)、`js/ui/parchment-map.js:245` (4669 chars)、`js/ui/parchment-map.js:524` (6348 chars)、`js/ui/parchment-map.js:682` (4630 chars)

## 入口与内联主脚本 (`root`)
- **`index.html`** (122.5KB, 1281L ⚠超长行:1168)
- **`ui-foreground.svg`** (7.0KB, 56L)
- **`ui-archive-art.svg`** (8.3KB, 89L)

## 样式表 (`css`)
- **`css/frontend-screens.css`** (24.7KB, 366L)
- **`css/inventory-star-ring.css`** (17.6KB, 599L)
- **`css/stardust-ui-luxury.css`** (25.6KB, 736L)

## 菜单、地图、星环、星引与 HUD (`js/ui`)
- **`js/ui/startup.js`** (0.2KB, 2L)
- **`js/ui/save-slots.js`** (16.2KB, 326L)：`MAX_SLOTS`:3, `report`:28, `requireSlot`:32, `assertCurrent`:35, `liveData`:41, `validSnapshot`:46, `readSnapshot`:50, `applyChanges`:57, `saveLive`:79, `syncActive`:94, `summarize`:101, `list`:149, `stopOutgoingPage`:159, `replaceActive`:164 …(+8)
- **`js/ui/controls.js`** (19.4KB, 253L)：`stardustReadable`:8, `stardustMap`:9, `stardustApply`:10, `stardustSyncKeyLabels449`:11, `stardustLoad`:15, `stardustFeedback`:20, `stardustRenderKeys`:21, `stardustOpenKeys`:22, `resetStick449`:55, `setDirectionMode449`:56, `syncDirections`:62, `wheelDirection`:65, `stickDirection449`:73, `setCombatLayout`:117 …(+10)
- **`js/ui/pause-explore-and-tutorial.js`** (28.6KB, 256L)：`returnToChapters`:6, `readable455`:73, `lessonCards455`:74, `renderLesson455`:83, `openLesson455`:84, `closeLesson455`:85, `explorerLayout455`:91, `renderMap455`:95, `stopMilestone456`:119, `milestoneNote456`:120, `triggerMilestoneFx63`:125, `drawMilestoneFx63`:141, `playMilestone456`:181, `soundLabel456`:208 …(+2)
- **`js/ui/inventory-legacy.js`** (26.1KB, 115L ⚠超长行:78,79)：`relics459`:3, `saveRelics459`:5, `own459`:6, `volley459`:7, `fireOrb459`:8, `k30`:12, `orbBossDamage459`:29, `relicInfo459`:30, `collectionTick459`:39, `bagOpen459`:42, `bag459`:43, `style459`:45, `renderBag459`:46, `openBag459`:47 …(+18)
- **`js/ui/mobile-input.js`** (20.9KB, 155L)：`mobile05IsPhone`:6, `mobile05CanAct`:7, `mobile05Clear`:8, `mobile05Pointer`:14, `mobile05CloseMore`:46, `mobile05Map`:50, `mobile05OpenMore`:51, `mobile05Sync`:55, `mobile05Mount`:70
- **`js/ui/main-menu.js`** (34.3KB, 591L)：`CH21`:3, `MOON_AREA21`:12, `RECENT21`:13, `ROMAN_SLOTS21`:15, `readRecent21`:27, `writeRecent21`:28, `ago21`:29, `readSaves21`:32, `saveSentence21`:45, `pickDefault21`:49, `refresh21`:54, `renderActiveSlot21`:56, `renderSlots21`:70, `render21`:109 …(+38)
- **`js/ui/engravings.js`** (13.7KB, 157L)：`srToast21`:7, `srHp21`:8, `SR_LAMP_KEY21`:11, `SR_CAPACITY_COSTS21`:12, `SR_MAX_CAPACITY21`:13, `SR_ENGRAVES21`:14, `srLoadLamp21`:32, `srLampSave21`:51, `srEquip21`:52, `srEngrave21`:60, `srExpand21`:69, `srSessionReset21`:75, `srLampPickup21`:77, `srVigil21`:91 …(+8)
- **`js/ui/star-guide-and-pause.js`** (26.6KB, 416L)：`srForgeTarget21`:3, `srWindTarget21`:17, `srGuideTarget21`:59, `SR_GATHER21`:67, `srGuide21`:69, `srWispAnchor21`:76, `srWispLaunch21`:77, `srWispPos21`:83, `srWispTick21`:89, `srWispDraw21`:98, `srForgeExtras21`:123, `srArcTick21`:133, `srArcDraw21`:141, `srForestExtras21`:152 …(+15)
- **`js/ui/forge-panel.js`** (12.4KB, 108L)：`g30Panel`:2, `g30Open`:8, `g30Cv`:9, `NPAL30`:10, `g30DrawNeedle`:16, `g30Stats`:45, `g30Render`:46, `growthOpen30`:69, `growthClose30`:70, `g30HoldStart`:74, `g30HoldEnd`:76, `g30Forge`:77, `g30Btn`:94
- **`js/ui/inventory-keyboard.js`** (5.2KB, 79L)：`bagZone37`:4, `bagItems37`:5, `bagTabs37`:6, `bagCurItem37`:7, `bagFocus37`:8, `bagNeighbor37`:17, `bagTabStep37`:27, `bagTick37`:33, `bagZoneKey37`:35
- **`js/ui/hud-and-wall-rendering.js`** (21.9KB, 264L)：`side37`:8, `count37`:11, `area37`:12, `menu37`:13, `HUD37`:15, `hudArea37`:16, `hudAreaName37`:21, `hudTick37`:27, `w37h`:100, `W37_RUNE`:103, `w37Roots`:104, `w37Label`:134, `W37_GONE`:141, `w37ForestKey`:142 …(+5)
- **`js/ui/parchment-map.js`** (70.1KB, 1057L ⚠超长行:245,524,682)：`MAP37_GEO`:8, `M37C`:699, `M37_REG`:700, `m37X`:710, `m37Area`:711, `M37_LINKS`:713, `M37V`:716, `m37Save`:718, `m37Mark`:725, `m37MarkRect`:729, `m37Seed`:731, `m37MarkT`:742, `M37`:751, `m37`:752 …(+37)
- **`js/ui/map-travel-and-input.js`** (18.2KB, 211L)：`m37Chrome`:2, `m37Sfx`:21, `map37Open`:27, `m37FinishClose`:42, `map37Close`:46, `m37Tick`:52, `m37TravelSetup`:75, `m37Pick`:92, `m37Go`:98, `m37Journal`:121, `m37Up`:159
- **`js/ui/inventory-star-ring.js`** (25.1KB, 548L)：`v42EnsureAudio`:4, `v42EnsureCanvas`:62, `v42StartFxLoop`:83, `v42SpawnBurst`:202, `v42PlaySocketAnim`:224, `v42RenderNodeDetail`:294, `v42RenderCrest`:354
- **`js/ui/dev-tools.js`** (31.4KB, 584L)：`beginPractice`:28, `discardPractice`:37, `addTestRelics`:59, `applyGifts`:65, `setFeather`:87, `unlockLampSkills`:101, `unlockAll`:106, `equip`:114, `launch`:135, `moonTargets`:147, `forestTargets`:176, `forgeTargets`:237, `windTargets`:273, `mirrorTargets`:294 …(+18)
- **`js/ui/touch-selection.js`** (14.1KB, 110L)：`stardustInitTouch`:6, `clearInput`:35, `clean`:36, `measure`:37, `defaults`:38, `topEdge`:39, `render`:40, `choose`:60, `start`:61, `finish`:62, `appearance`:92, `reflow`:100
- **`js/ui/key-settings.js`** (0.3KB, 4L)
- **`js/ui/fullscreen.js`** (3.8KB, 41L)：`hint`:8, `unlock`:9, `lockJournal`:10, `enter`:16, `toggle`:21, `sync`:24, `init`:34
- **`js/ui/hud-measure.js`** (0.9KB, 9L)
- **`js/ui/options.js`** (3.0KB, 26L)：`init`:2

## 核心引擎、物理绘图与音频 (`js/core`)
- **`js/core/runtime.js`** (28.5KB, 455L)：`MUTE_KEY`:3, `LOWER_VIEW_SPLIT`:4, `shaftEase`:6, `resetShaftView`:10, `stepShaftView`:15, `titleBgm43`:33, `titleAudioHint43`:34, `titleAudioUnlock43`:35, `titleVolume43`:36, `wantsTitleBgm43`:39, `dismissTitleAudioHint43`:40, `syncTitleBgm43`:48, `unlockTitleBgm43`:78, `initAudio`:92 …(+27)
- **`js/core/world-entry.js`** (11.3KB, 136L ⚠超长行:1)：`setup`:1
- **`js/core/attack-input.js`** (2.8KB, 57L)：`comboKeyAt`:7, `comboTravel`:16, `aimFromInput`:23, `resetAimVisual`:30, `attackArcHits`:31, `tapAssistAngle`:36, `queueTouchSlash`:37, `finishAttackPointer`:48
- **`js/core/world-drawing.js`** (51.1KB, 667L)：`drawSnowAvatar`:2, `srReady`:38, `forestStar448`:39, `forestDrawMarker448`:40, `forestDrawRouteCue448`:185, `forestDrawBoss448`:192, `forestDrawBossTelegraph448`:209, `forestFireflies453`:225, `forestDrawFireflies453`:226, `forestDrawWorld`:227, `drawShaftShade`:279, `poly`:287, `forestMoth61`:543, `drawChibiSlime62`:579 …(+2)
- **`js/core/dialogue-audio-and-rewards.js`** (35.1KB, 763L)：`showDialoguePage18`:17, `openDialogue18`:24, `closeDialogue18`:37, `keeperHint18`:67, `moonAqueductSetup18`:110, `moonReadAqueduct18`:119, `drawAqueduct18`:124, `drawForestEntrance18`:144, `makeWaterVoice18`:181, `updateWater18`:212, `playBgm18`:240, `retryBgm18`:247, `drawDashTrail18`:264, `rewardX18`:284 …(+10)
- **`js/core/chapter-transitions-and-rendering.js`** (24.2KB, 264L)：`FF_START23`:7, `ff23`:8, `ffInit23`:9, `moonInitMapBase23`:13, `ffTick23`:14, `ffDraw23`:37, `ffHud23`:51, `EMBER_BRAZ23`:60, `ember23`:61, `emberStart23`:62, `emberTick23`:72, `emberSky23`:86, `emberWorld23`:98, `emberHud23`:114 …(+24)
- **`js/core/characters.js`** (41.5KB, 539L)：`HERO28`:8, `hero28Tint`:9, `hero28Chain`:10, `hero28ChainStep`:11, `hero28Pose`:20, `hero28Update`:33, `hero28Ghost`:54, `hero28Leg`:64, `hero28Arm`:70, `hero28Draw`:76, `hero28Feet`:170, `hero28FrontArm`:180, `hero28Slash`:213, `hero28SnowBack`:240 …(+9)
- **`js/core/music-cues-and-revisits.js`** (8.8KB, 99L)：`FORGE_STING35`:1, `RV33_KEY`:12, `RV33`:13, `rv33Save`:14, `rv33Feather`:15, `RV33_EYES`:16, `rv33Eye`:22, `rv33Setup`:23, `rv33Tick`:25, `rv33Draw`:44, `RV33_NEWS`:65, `rv33News`:71, `rv33Beckon`:73, `rv33Cards`:94
- **`js/core/starmap-companion.js`** (6.2KB, 61L)：`STAR37`:5, `STAR37_LINES`:6, `star37Say`:7, `star37Sketch`:8, `star37Update`:10, `star37Draw`:21

## 第一章 · 月影遗迹 (`js/chapter1`)
- **`js/chapter1/explore.js`** (18.6KB, 221L)：`MOON_SAVE`:2, `MOON_LEGACY_SAVE`:3, `moonLoad`:7, `moonWrite`:11, `moonSay`:15, `moonRespawn`:16, `moonLampActivate`:24, `moonHealCheck`:27, `moonInitMap`:32, `moonFreshProgress`:96, `moonInstallBridge`:97, `moonAddExploration`:100, `moonSaveExploration`:123, `moonExploreUpdate`:124 …(+4)
- **`js/chapter1/drawing.js`** (8.0KB, 146L)：`moonDrawLayer`:1, `moonDrawEnvironment`:8, `moonBuildStone`:63, `moonDrawStone`:99, `moonDrawLamps`:114, `moonDrawDeath`:137
- **`js/chapter1/three-tier-map.js`** (28.0KB, 311L)：`MOON_UP22`:8, `MOON_LAMPS22`:9, `MOON_SAFE_X22`:10, `moonSafeY22`:11, `MOON_SEALS22`:12, `MOON_GATE22`:13, `moonPhaseT22`:14, `moonHintOnce22`:16, `moonSeals22`:17, `moonHasSeal22`:18, `moon22Build`:21, `moonInitMapBase22`:71, `moonTick22`:75, `moonArenaTick22`:114 …(+13)
- **`js/chapter1/scene-layers.js`** (8.0KB, 97L)：`SC23_SRC`:1, `SC23`:6, `sc23Ok`:8, `moonStyleF23`:9, `sc23Strip`:10, `sc23Falls`:19, `moonFF23`:26, `moonFireflies23`:27, `moonEnv23`:35, `moonGrassPat23`:66, `moonGrass23`:67, `moonDecor23`:68, `moonFg23`:87, `moonFront23`:88

## 第二章 · 幽蓝深林 (`js/chapter2`)
- **`js/chapter2/world.js`** (46.9KB, 470L)：`CH2_ART`:2, `forestLabel60`:13, `forestPillLabel65`:20, `forestGroundArt61`:36, `forestChest60`:46, `FOREST_SAVE`:53, `FOREST_FLOOR`:54, `FOREST_ARENA`:55, `FOREST_ROUTES`:75, `FOREST_GATES22_DATA`:87, `FOREST_FLASKS452`:94, `FOREST_CP_NAMES`:95, `FOREST_AREA_NAMES`:96, `FOREST_TRIALS`:97 …(+32)
- **`js/chapter2/scenes.js`** (24.6KB, 275L ⚠超长行:1)：`SC22_SRC`:1, `SC22`:5, `sc22Ok`:7, `sc22Img`:8, `sc22Size`:11, `sc22Rng`:12, `sc22Glow`:13, `sc22Tint`:14, `sc22GlowCyan`:15, `sc22Vig`:16, `sc22Vignette`:17, `FL22`:24, `sc22Forest`:29, `sc22ForestInit`:30 …(+21)
- **`js/chapter2/route-revision.js`** (9.0KB, 109L)：`FOREST_GATES22`:3, `srFreeze22`:4, `srGateAwake22`:5, `srGateLabel22`:12, `gatePanel22`:13, `srGateClose22`:15, `srGardenOption66`:16, `srGateTravel22`:26, `srGateFlash22`:35, `srGateUse22`:36, `forestDrawPortal448`:61, `forestDrawLantern448`:85, `srTwigHinted22`:103, `srTwigHint22`:104
- **`js/chapter2/giant-tree.js`** (32.2KB, 825L)：`harpReward60`:1, `GT54_INNER_BOUNDS`:16, `GT54_WEST_BOUNDS`:17, `GT54_LAMPS`:19, `GT54_HARP_STRINGS`:26, `GT54_HARP_CODE`:32, `GT54_STELE`:33, `GT54_CACHE`:34, `GT54_LATCH`:35, `GT54_CRYSTAL`:36, `GT54`:38, `gt54LampCount`:58, `gt54InInner`:63, `gt54InWest`:67 …(+8)
- **`js/chapter2/vine-gate.js`** (17.1KB, 445L)：`VG54_WALL`:7, `VG54_VEIL`:8, `VG54`:10, `vg54SpawnRootLeaves`:19, `vg54SpawnLeaves`:37, `vg54OpenWall`:54, `vg54DrawVeilAndRetract`:200, `vg54DrawRootThicket`:289
- **`js/chapter2/spore-forest.js`** (19.0KB, 504L)：`SF54_BUDS_DEF`:4, `SF54_THORNS`:20, `SF54`:30, `sf54SpawnSpores`:40, `sf54SyncDynamicWorld`:57, `sf54BounceBud`:94, `sf54CheckPogoHit`:116, `sf54HitThorn`:129, `sf54DrawArchitecture`:302, `sf54DrawThorn`:341, `sf54DrawWorld`:412
- **`js/chapter2/forest-ecology.js`** (5.0KB, 137L)：`ECO54_LANTERN_DEFS`:8, `ECO54`:24, `eco54DrawLanterns`:87
- **`js/chapter2/boss-warden54.js`** (30.1KB, 678L)：`bossHint`:15, `clearCast`:22, `expose`:30, `prepare`:57, `volley`:80, `whip`:91, `bounce`:109, `hazard`:136, `erupt`:139, `active`:143, `oval`:234, `stroke`:237, `ring`:240, `lotusBloom`:243 …(+4)
- **`js/chapter2/emerald-abyss.js`** (38.4KB, 894L)：`EA59_PLATFORMS`:2, `EA59_BRIDGE`:9, `EA59_WINDS`:11, `EA59_SAFE`:12, `EA61_RUNS`:17, `EA59_BUDS`:23, `EA61_LIPS`:24, `EA59_STARS`:44, `ea59AddStars`:46, `ea59Platform`:50, `ea59Wind`:54, `ea59Bridge`:57, `EA59_OBJECTS`:60, `nestTrialActive62`:67 …(+38)

## 战斗、星能、成长与一二章首领 (`js/battle`)
- **`js/battle/chapter1-2-bosses.js`** (9.9KB, 122L)：`forestBatUpdate448`:2, `forestBossDamage448`:17, `forestBossUpdate`:31, `moonBossDamage451`:77, `moonBossUpdate451`:84, `moonBossDraw451`:110
- **`js/battle/supplies-and-root-bloom.js`** (33.4KB, 423L)：`journey452`:2, `supplyMax452`:5, `supplyState452`:8, `journeySave452`:9, `journeyNotice452`:10, `refillFlask452`:11, `useFlask452`:16, `rewardTick452`:27, `rewardDescription452`:35, `flaskButton452`:36, `supplyHud452`:45, `rootAtmosphere454`:50, `rootRainJar454`:57, `rootTree454`:58 …(+21)
- **`js/battle/physics-and-collisions.js`** (24.9KB, 327L)：`enemyShotSolid`:2, `enemyShotWall`:5, `enemyCanShoot`:15, `stopEnemyShot`:19, `update`:29, `bossBullet`:281, `fireBossPattern`:285
- **`js/battle/pogo.js`** (3.9KB, 54L)：`POGO24`:5, `pogoBox24`:6, `pogoBounce24`:7, `pogoStart24`:15, `pogoTick24`:24, `pogoDraw24`:45
- **`js/battle/growth.js`** (31.0KB, 330L)：`g30Save`:17, `g30SkillEquipped`:18, `g30ToggleSkill`:19, `g30ChangeDust`:26, `growthMaxHp30`:31, `growthHpText30`:32, `NEEDLE30`:34, `CORES30`:41, `CH30`:48, `SHARDS30`:50, `g30Has`:67, `growthExpected30`:70, `growthNeedleK30`:71, `growthFinisher30`:72 …(+41)
- **`js/battle/star-energy-and-skills.js`** (30.0KB, 717L)：`g30En`:4, `C30`:5, `C30_DELAY`:6, `g30EnRender`:7, `g30EnGain`:9, `g30EnSpend`:10, `C30S`:12, `MEND_SND58`:56, `mendLabel41`:116, `mendStill41`:122, `startMend41`:126, `endMend41`:140, `tickMend41`:161, `drawMendHeart58`:284 …(+9)

## 第三章 · 烬星熔城 (`js/chapter3`)
- **`js/chapter3/world.js`** (44.1KB, 256L ⚠超长行:140)：`FORGE460_KEY`:2, `FW460`:3, `forgeRoomData460`:4, `forgePalette460`:10, `forgeRooms460`:11, `forgeVertical460`:12, `forgeEdges460`:13, `forgeShaftOffset460`:16, `forgeStairOffset460`:17, `forgeLampIds460`:18, `forgeNotes460`:19, `forgeFresh460`:20, `forge460`:21, `forgeDoors460`:22 …(+43)
- **`js/chapter3/scenery.js`** (42.4KB, 508L)：`forgeArchArt04`:5, `forgeGlowArt04`:9, `forgePipeArt04`:12, `forgeWindowArt04`:16, `forgeRoomSkinArt04`:23, `forgeCylinderArt04`:115, `forgeHeroMachineArt04`:121, `forgeRoomDetailArt04`:175, `forgeDrawDoor460`:233, `forgeBreakTick460`:331, `forgeBoundsView05`:346, `forgePassageOpen05`:351, `forgeAperturesView05`:365, `forgeRoomViewPlan04`:375 …(+8)
- **`js/chapter3/route-and-machinery.js`** (28.5KB, 305L)：`forgeSegmentHit05`:3, `forgePlayerWallHit05`:11, `forgePower06`:25, `forgeCycle06`:26, `forgeReplay06`:27, `forgeSound06`:38, `forgeFlow06`:59, `forgeDial06`:63, `forgeWheel06`:66, `forgeMapSize06`:125, `forgeMapLocate06`:126, `forgeOperation07`:136, `forgeSteam07`:146, `forgeLoad07`:149 …(+5)
- **`js/chapter3/power-and-trials.js`** (24.6KB, 240L)：`forgeCommission09`:32, `forgeSeals09`:35, `forgeNewEnemy09`:49, `forgeRay09`:50, `forgeEnemyShot09`:51, `forgeEnemyGround09`:52, `forgeEnemyStep09`:59, `forgeStart09`:113, `forgeFail09`:121, `forgeRetry09`:124, `forgeFinish09`:125, `forgeTick09`:130
- **`js/chapter3/pressure-and-platforms.js`** (25.4KB, 272L)：`forgeLavaRelevant10`:4, `forgeCanSee10`:23, `forgeEnemyBox10`:46, `forgeEliteResolve10`:47, `forgeStartTrial460`:67, `forgeResetTrial460`:71, `forgePressure10`:72, `forgeTrialTick460`:73, `forgePressureLock10`:74, `forgeDrawPress10`:89, `forgeDrawEnemy10`:101, `forgeTrialDraw460`:166, `forgeTrialHud460`:174, `forgeFullLife11`:226 …(+5)
- **`js/chapter3/industrial-art.js`** (27.7KB, 307L)：`forgeDiscArt12`:20, `forgeEllipseArt12`:23, `forgeCastArt12`:26, `forgeRivetsArt12`:34, `forgePipeArt12`:37, `forgeWheelArt12`:43, `forgeGaugeArt12`:49, `forgeWallLampArt12`:54, `forgeWallArt12`:59, `forgeCityApertureArt12`:85, `forgeHouseArt12`:108, `forgeRadiatorArt12`:114, `forgeStackArt12`:119, `forgeCoalArt12`:125 …(+2)
- **`js/chapter3/workshop.js`** (12.6KB, 211L)：`forgeCanStartEscape12`:34, `forgeStageHint12`:35, `forgeSpawnPortals12`:56, `forgeChooseSpawn12`:70, `forgeQueueArrival12`:80, `forgeArrivalHold12`:85, `forgeDrawArrivals12`:195
- **`js/chapter3/lift-train-and-locks.js`** (41.6KB, 756L ⚠超长行:496)：`forgePressureLanding13`:51, `forgeGrilleFromRight13`:54, `forgeGrilleHint13`:57, `forgeLiftStep13`:136, `forgeShuttleStep132`:177, `forgePressureJet13`:268, `forgePressureFront132`:275, `forgeNameplate12`:397, `forgeDrawLava12`:402, `forgeDrawVent12`:413, `forgeDrawControl12`:451, `forgeDrawBoarding12`:497, `forgeStartRide12`:508, `forgeRideTick12`:514 …(+7)
- **`js/chapter3/music.js`** (24.3KB, 553L)：`forgeMusicStage14`:16, `forgeAlignMusic14`:28, `forgeScoreLabel14`:41, `forgeBossReady14`:75, `forgePressureAlarm15`:253, `forgeGateNear15`:320, `forgePressureExitClosed15`:325, `forgeBagOwns15`:436, `forgeDrawArchiveLatch16`:485, `forgeAtMusicCue16`:528, `forgeFadeLength16`:546
- **`js/chapter3/boss-agnes.js`** (15.5KB, 383L)：`forgeWardenReset17`:33, `forgeWardenStartFight17`:96, `forgeWardenSet17`:179, `forgeWardenPrepare17`:185, `forgeWardenEffect17`:202, `forgeWardenFire17`:206, `forgeWardenStrike17`:216, `forgeWardenTick17`:237, `forgeWardenDefeat17`:313, `forgeWardenDamage17`:333, `forgeWardenMelee17`:356, `forgeWardenShot17`:363
- **`js/chapter3/boss-agnes-art.js`** (14.6KB, 300L)：`forgeDrawWardenHall17`:1, `forgeDrawWardenActor17`:40, `forgeDrawWardenEffects17`:126, `forgeWardenShake17`:208, `forgeDrawWardenWorld17`:213, `forgeDrawWardenHud17`:268
- **`js/chapter3/pressure-shaft.js`** (18.1KB, 439L)：`shaftTiles19`:24, `shaftReplace19`:46, `shaftRestore19`:80, `steamColumn19`:135, `shaftJetPhase19`:143, `shaftTurretsStep19`:148, `drawShaftRoom19`:281, `shaftSection19`:304, `drawSteamColumn19`:325, `drawPressure19`:358
- **`js/chapter3/boss-entrance-and-relays.js`** (15.1KB, 354L)：`forgeWardenCanWake20`:8, `forgeWardenPose20`:13, `forgeWardenArenaTick20`:22, `drawWardenWake20`:49, `forgeWardenContact20`:60, `sentryStatus20`:80, `drawSentryRelays20`:151, `eliteJets20`:211, `openKeeper20`:245
- **`js/chapter3/scene-layers.js`** (17.7KB, 207L)：`FG22_THEME`:3, `sc22Rooms`:16, `sc22RoomPlan`:17, `textureRect39`:35, `windTexture39`:67, `windTexturePath39`:71, `sc22ForgeView`:78, `sc22Par`:79, `sc22Prop`:80, `forgeRoomArt21`:87, `sc22ForgeFront`:113, `sc22Grate`:121, `forgeDrawPlatform10`:122, `forgeDrawPlatform22`:124 …(+3)
- **`js/chapter3/escape-and-enemies.js`** (34.9KB, 471L)：`STEAM22`:6, `steamPuff22`:7, `steamPuffSprite22`:8, `STEAM_VENTS26`:19, `forgeSteamStep22`:20, `forgeSteamDraw22`:52, `forgeDrawLamp22`:91, `FORGE_LOCKERS22`:141, `FORGE_LAUNCH22`:142, `forgeLockerStar22`:143, `forgeLocker22Pos`:144, `forgeLockerOpen22`:145, `forgeTerrain22`:146, `forgeGeometryBase22`:169 …(+22)
- **`js/chapter3/escape-shaft.js`** (12.2KB, 210L)：`SHAFT28`:33, `shaft28VentPhase`:38, `shaft28Init`:45, `shaft28Temp`:49, `shaft28Pop`:57, `shaft28BobY`:58, `arenaMusic24`:208

## 第四章 · 风下长街 (`js/chapter4`)
- **`js/chapter4/world-and-wind.js`** (55.2KB, 688L)：`SC23W_SRC`:1, `SC23W`:5, `sc23wOk`:7, `WIND_SAVE23`:8, `wind23`:9, `WIND_HOUSES23`:12, `WIND_AWN23`:19, `windLayout23`:20, `WIND_LAMPS23`:49, `WIND_STARS23`:51, `windFresh23`:55, `windLoad23`:56, `windWrite23`:57, `windFlag23`:58 …(+53)
- **`js/chapter4/encounters.js`** (20.2KB, 218L)：`windComplete24`:5, `WIND_BUNTING24`:14, `WIND_MILLS24`:15, `windDecor24`:16, `windBreak24`:28, `windGliding24`:34, `windGlideTick24`:35, `windGlideDraw24`:40, `windMobs24`:50, `windMob24`:51, `windMobBox24`:52, `windMobsInit24`:53, `windKiteRecover24`:61, `windMobHurt24`:66 …(+15)
- **`js/chapter4/boss-and-rendering.js`** (23.1KB, 241L)：`KITE24`:8, `windKiteStart24`:9, `windKiteReset23`:11, `windKiteVuln24`:12, `windKiteBox24`:13, `windBellBox24`:14, `windKiteHurt24`:15, `windKiteMelee24`:21, `windKiteTick23`:23, `windToll24`:85, `windKiteDraw23`:86, `windKiteHud24`:114, `WCACHE24`:143, `wCached24`:144 …(+11)
- **`js/chapter4/music.js`** (1.9KB, 20L)：`WIND_MUSIC24`:2, `WIND_ZONES24`:7, `windMusicKey24v`:8, `windMusicKey24`:9
- **`js/chapter4/town-expansion.js`** (45.7KB, 506L)：`WIND_FY31`:6, `WIND_ROOMS31`:7, `windLampStats31`:34, `windTalkLines31`:35, `windInspectLines31`:69, `WIND_KITES31`:103, `WIND_MILL31`:105, `windEastLayout31`:106, `WIND_GLASS31`:125, `windDoorSfx31`:131, `windEnterRoom31`:132, `windLeaveRoom31`:135, `windRoomAt31`:138, `windDoorOf31`:166 …(+7)

## js/chapter5 (`js/chapter5`)
- **`js/chapter5/world.js`** (21.7KB, 439L)：`MIRROR_SAVE55`:3, `MIRROR_Y55`:4, `MIRROR_WORLD55`:5, `M55_ZONES`:9, `M55_LAMPS`:22, `M55_WELLS`:34, `mirrorFresh55`:46, `mirrorLoad55`:58, `mirrorWrite55`:77, `mirrorFlag55`:84, `mirrorSet55`:85, `mirrorZoneAt55`:87, `mirrorSay55`:107, `mirrorBuildLayout55`:115 …(+7)
- **`js/chapter5/mirror-renderer.js`** (31.5KB, 736L)：`CH5_ART`:4, `MC55`:16, `mirrorWaterY55`:48, `mirrorRegionWeights55`:55, `mirrorEnv55`:69, `mirrorBackdrop55`:239, `mirrorDrawPlatform55`:328, `mirrorWorld55`:436, `mirrorFront55`:630
- **`js/chapter5/mirror-mechanics.js`** (18.9KB, 415L)：`mirrorBounce55`:3, `mirrorSetupMechanics55`:6, `mirrorTrace55`:19, `test`:28, `mirrorScatter55`:51, `mirrorParticles55`:58, `mirrorFoot55`:72, `mirrorTwin55`:97, `mirrorMelee55`:112, `mirrorReady55`:132, `mirrorEchoTrigger55`:135, `mirrorTarget55`:157, `mirrorPanel55`:172, `mirrorRest55`:185 …(+9)
- **`js/chapter5/enemies.js`** (8.8KB, 209L)：`mirrorSpawnEnemies55`:2, `mirrorBreakShield55`:23, `mirrorDamage55`:27, `mirrorHitEnemies55`:37, `mirrorLaser55`:46, `mirrorLaserTick55`:51, `mirrorLaserDraw55`:56, `mirrorTickEnemies55`:63, `mirrorDrawEnemies55`:136
- **`js/chapter5/boss-tide.js`** (11.8KB, 295L)：`mirrorArena55`:3, `mirrorCore55`:13, `mirrorBossInit55`:16, `mirrorBossReset55`:23, `mirrorComplete55`:28, `mirrorEndMove55`:35, `mirrorTideWin55`:39, `mirrorPhase55`:50, `mirrorTideHit55`:64, `mirrorBossMelee55`:75, `mirrorTideCast55`:89, `mirrorTideVolley55`:106, `mirrorTideMove55`:119, `mirrorBossTick55`:137 …(+2)
- **`js/chapter5/transition-and-music.js`** (9.8KB, 238L)：`MIRROR_MUSIC55`:4, `mirrorMusicKey55`:15, `startWindToMirrorGlide55`:33, `drawWindToMirrorGate55`:41, `drawWindToMirrorOverlay55`:85

## js/dev (`js/dev`)
- **`js/dev/qa-bridge.js`** (9.9KB, 247L)：`qaTick`:223
