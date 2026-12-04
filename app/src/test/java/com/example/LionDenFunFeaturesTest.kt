package com.example

import androidx.compose.ui.test.assertIsDisplayed
import androidx.compose.ui.test.junit4.createComposeRule
import androidx.compose.ui.test.onNodeWithTag
import androidx.compose.ui.test.onNodeWithText
import androidx.compose.ui.test.performClick
import androidx.compose.ui.test.performScrollTo
import com.example.data.CampusMiniGameType
import com.example.data.CampusWeather
import com.example.data.FunSessionProgress
import com.example.data.LionDenFunEngine
import com.example.data.MiniGameRewardResult
import com.example.data.StatCelebrationBanner
import com.example.data.StatFeedbackChip
import com.example.data.StudentCareer
import com.example.ui.components.CampusArcadeMiniGameDialog
import com.example.ui.components.CampusPulseSwipeDeckCard
import com.example.ui.components.OdimLuckyWheelDialog
import com.example.ui.screens.LionDenGameScreen
import com.example.ui.theme.MyApplicationTheme
import org.junit.Assert.assertEquals
import org.junit.Assert.assertFalse
import org.junit.Assert.assertNotNull
import org.junit.Assert.assertTrue
import org.junit.Rule
import org.junit.Test
import org.junit.runner.RunWith
import org.robolectric.RobolectricTestRunner
import org.robolectric.annotation.Config
import kotlin.random.Random

@RunWith(RobolectricTestRunner::class)
@Config(sdk = [35], qualifiers = "w411dp-h915dp")
class LionDenFunFeaturesTest {

    @get:Rule
    val composeTestRule = createComposeRule()

    @Test
    fun funEngine_weatherGistAndSwipeDeckWorkCorrectly() {
        val sampleCareer = StudentCareer(
            id = "c1",
            userId = "u1",
            studentName = "Chinedu Okeke",
            regNumber = "2026/250111",
            department = "Computer Science",
            hostel = "Zik's Flats",
            cgpa = 4.72,
            naira = 65000L,
            sugOffice = "Hall Governor"
        )
        val weather = LionDenFunEngine.weatherForCareer(200L, 1L, 3L)
        assertNotNull(weather)

        val headlines = LionDenFunEngine.generateBreakingGistHeadlines(sampleCareer, weather, swipeStreak = 4)
        assertTrue(headlines.size >= 4)
        assertTrue(headlines.any { it.contains("Chinedu") })
        assertTrue(headlines.any { it.contains("4x") })

        // Verify swipe deck cycles through unseen cards
        val firstCard = LionDenFunEngine.nextSwipeCard(emptySet(), 0)
        val secondCard = LionDenFunEngine.nextSwipeCard(setOf(firstCard.id), 0)
        assertTrue(firstCard.id != secondCard.id)
    }

    @Test
    fun funEngine_miniGameScoringAndRhythmJudgementAreAccurate() {
        // CBT Blitz Rank S
        val cbtS = LionDenFunEngine.evaluateCbtBlitzReward(
            correctCount = 8,
            totalAnswered = 10,
            maxCombo = 6,
            weather = CampusWeather.EXAM_CRUNCH_NIGHT
        )
        assertEquals("S", cbtS.rankGrade)
        assertTrue(cbtS.prepDelta >= 20)
        assertTrue(cbtS.nairaDelta > 0L)
        assertEquals("CBT Blitz Prodigy", cbtS.badgeAwarded)

        // Okpa Rush generator & reward
        val order = LionDenFunEngine.generateSnackOrder(orderId = 1, difficultyStep = 3, random = Random(42))
        assertEquals(3, order.items.size)
        val okpaS = LionDenFunEngine.evaluateOkpaRushReward(
            ordersServed = 8,
            maxCombo = 5,
            rawCashEarned = 14000L,
            weather = CampusWeather.NSUKKA_STORM
        )
        assertEquals("S", okpaS.rankGrade)
        assertTrue(okpaS.nairaDelta > 18000L)
        assertEquals("SUB Okpa Tycoon", okpaS.badgeAwarded)

        // Rhythm hit windows
        assertEquals(LionDenFunEngine.RhythmHitGrade.PERFECT, LionDenFunEngine.judgeRhythmTap(0.84f))
        assertEquals(LionDenFunEngine.RhythmHitGrade.GREAT, LionDenFunEngine.judgeRhythmTap(0.72f))
        assertEquals(LionDenFunEngine.RhythmHitGrade.MISS, LionDenFunEngine.judgeRhythmTap(0.40f))

        val dropReward = LionDenFunEngine.evaluateAfrobeatsDropReward(
            perfectHits = 14,
            greatHits = 4,
            maxCombo = 12,
            hasSpeakerGear = true,
            weather = CampusWeather.CARNIVAL_VIBE
        )
        assertEquals("S", dropReward.rankGrade)
        assertTrue(dropReward.credDelta >= 15)

        // Shuttle Dash
        val dashReward = LionDenFunEngine.evaluateShuttleDashReward(
            collectiblesGrabbed = 9,
            distanceScore = 900,
            crashes = 0,
            weather = CampusWeather.HARMATTAN_GOLD
        )
        assertEquals("S", dashReward.rankGrade)
        assertTrue(dashReward.energyDelta > 0)
    }

    @Test
    fun funEngine_missionsAndWheelWorkProperly() {
        val career = StudentCareer(streetCred = 55L, politicalClout = 20L)
        val session = FunSessionProgress(
            swipesCompleted = 3,
            miniGamesPlayed = 2,
            okpaOrdersServed = 4,
            claimedMissionIds = setOf("mission_pulse_3")
        )
        val missions = LionDenFunEngine.computeMissions(career, session)
        assertEquals(4, missions.size)
        val pulseMission = missions.first { it.mission.id == "mission_pulse_3" }
        assertTrue(pulseMission.isClaimed)
        assertFalse(pulseMission.canClaim)

        val arcadeMission = missions.first { it.mission.id == "mission_arcade_2" }
        assertTrue(arcadeMission.canClaim)

        assertEquals(8, LionDenFunEngine.luckyWheelSegments.size)
        val seg = LionDenFunEngine.resolveWheelIndex(4)
        assertEquals("wheel_jackpot_15k", seg.id)
    }

    @Test
    fun denHub_displaysLivingAvatarArcadeSwipeDeckAndStatCelebration() {
        val sampleCareer = StudentCareer(
            id = "fun_career_1",
            userId = "u1",
            studentName = "Ngozi Obi",
            regNumber = "2026/249100",
            department = "Mass Communication",
            hostel = "Mary Slessor Hall",
            cgpa = 4.65,
            naira = 32000L,
            energy = 80L,
            sanity = 85L,
            inventory = listOf("Custom 'Lion Den' Varsity Jacket", "JBL Flip Hostel Bluetooth Speaker")
        )
        var launchedGame: CampusMiniGameType? = null
        var openedWheel = false

        composeTestRule.setContent {
            MyApplicationTheme(darkTheme = true) {
                LionDenGameScreen(
                    career = sampleCareer,
                    allCareers = listOf(sampleCareer),
                    hallOfFame = emptyList(),
                    statusBanner = null,
                    activeEventModal = null,
                    statCelebration = StatCelebrationBanner(
                        id = 1L,
                        headline = "🔥 Rank S Victory!",
                        chips = listOf(StatFeedbackChip("+₦10,000", true), StatFeedbackChip("+15 Prep", true)),
                        streakCount = 3
                    ),
                    onDismissBanner = {},
                    onLaunchMiniGame = { launchedGame = it },
                    onOpenLuckyWheel = { openedWheel = true },
                    onTriggerShenanigan = {},
                    onDismissShenanigan = {},
                    onResolveShenanigan = { _, _ -> },
                    onPerformSpotAction = {},
                    onNavigateMapTrek = {},
                    onNavigateMapShuttle = {},
                    onExecuteLandmarkAction = {},
                    onToggleCourseRegistration = {},
                    onAttendCourseLecture = {},
                    onStudyAtJpClarkLibrary = {},
                    onSitMidTermExams = {},
                    onSitFinalSemesterExams = {},
                    onInteractNpc = { _, _ -> },
                    onJoinOrAttendClub = {},
                    onSelectClique = {},
                    onAttendSocialEvent = {},
                    onBuyShopItem = {},
                    onSwitchHostel = {},
                    onCampaignOffice = {},
                    onSelectCareer = {},
                    onStartNewCareer = {},
                    onDeleteCareer = {},
                    onSignOut = {}
                )
            }
        }

        composeTestRule.onNodeWithTag("living_campus_hero_card").assertIsDisplayed()
        composeTestRule.onNodeWithTag("breaking_gist_ticker").assertIsDisplayed()
        composeTestRule.onNodeWithTag("stat_celebration_overlay").assertIsDisplayed()
        composeTestRule.onNodeWithTag("campus_arcade_launcher_card").assertExists()

        // Launch CBT Blitz directly from Arcade card
        composeTestRule.onNodeWithTag("launch_minigame_cbt_blitz").performScrollTo().performClick()
        assertEquals(CampusMiniGameType.CBT_BLITZ, launchedGame)

        // Open Odim Lucky Wheel
        composeTestRule.onNodeWithTag("open_lucky_wheel_button").performScrollTo().performClick()
        assertTrue(openedWheel)
    }

    @Test
    fun swipeDeckCard_triggersLeftAndRightDecisions() {
        val card = LionDenFunEngine.swipeDeck.first()
        var chosenRight = false
        composeTestRule.setContent {
            MyApplicationTheme(darkTheme = true) {
                CampusPulseSwipeDeckCard(
                    card = card,
                    swipeStreak = 2,
                    enabled = true,
                    onChooseLeft = {},
                    onChooseRight = { chosenRight = true }
                )
            }
        }
        composeTestRule.onNodeWithTag("swipe_right_button").performClick()
        assertTrue(chosenRight)
    }

    @Test
    fun cbtExamBlitzMiniGame_canAnswerAndClaimReward() {
        var claimedReward: MiniGameRewardResult? = null
        composeTestRule.setContent {
            MyApplicationTheme(darkTheme = true) {
                CampusArcadeMiniGameDialog(
                    gameType = CampusMiniGameType.CBT_BLITZ,
                    weather = CampusWeather.HARMATTAN_GOLD,
                    inventory = listOf("GS 101–208 Past Questions Vault"),
                    onClose = {},
                    onCompleteWithReward = { reward, _ -> claimedReward = reward }
                )
            }
        }

        composeTestRule.onNodeWithTag("cbt_option_0").performClick()
        composeTestRule.onNodeWithTag("cbt_finish_early_button").performScrollTo().performClick()
        composeTestRule.onNodeWithTag("minigame_victory_card").assertIsDisplayed()
        composeTestRule.onNodeWithTag("claim_minigame_reward_button").performClick()

        assertNotNull(claimedReward)
        assertEquals(CampusMiniGameType.CBT_BLITZ, claimedReward?.gameType)
    }

    @Test
    fun okpaRush_afrobeatsDrop_andShuttleDash_renderAndCompleteCleanly() {
        // 1. Okpa & Shawarma Rush
        var okpaReward: MiniGameRewardResult? = null
        composeTestRule.setContent {
            MyApplicationTheme(darkTheme = true) {
                CampusArcadeMiniGameDialog(
                    gameType = CampusMiniGameType.OKPA_RUSH,
                    weather = CampusWeather.NSUKKA_STORM,
                    inventory = emptyList(),
                    onClose = {},
                    onCompleteWithReward = { reward, _ -> okpaReward = reward }
                )
            }
        }
        composeTestRule.onNodeWithTag("okpa_rush_item_hot_okpa").assertExists()
        composeTestRule.onNodeWithTag("okpa_rush_cashout_button").performScrollTo().performClick()
        composeTestRule.onNodeWithTag("claim_minigame_reward_button").performClick()
        assertEquals(CampusMiniGameType.OKPA_RUSH, okpaReward?.gameType)
    }

    @Test
    fun afrobeatsDropMiniGame_rendersCanvasAndPadsAndClaimsReward() {
        var dropReward: MiniGameRewardResult? = null
        composeTestRule.setContent {
            MyApplicationTheme(darkTheme = true) {
                CampusArcadeMiniGameDialog(
                    gameType = CampusMiniGameType.AFROBEATS_DROP,
                    weather = CampusWeather.CARNIVAL_VIBE,
                    inventory = listOf("JBL Flip Hostel Bluetooth Speaker"),
                    onClose = {},
                    onCompleteWithReward = { reward, _ -> dropReward = reward }
                )
            }
        }
        composeTestRule.onNodeWithTag("afrobeats_rhythm_canvas").assertIsDisplayed()
        composeTestRule.onNodeWithTag("rhythm_pad_0").performClick()
        composeTestRule.onNodeWithTag("rhythm_finish_early_button").performClick()
        composeTestRule.onNodeWithTag("claim_minigame_reward_button").performClick()
        assertEquals(CampusMiniGameType.AFROBEATS_DROP, dropReward?.gameType)
    }

    @Test
    fun shuttleDashMiniGame_rendersRoadCanvasAndLaneControls() {
        var dashReward: MiniGameRewardResult? = null
        composeTestRule.setContent {
            MyApplicationTheme(darkTheme = true) {
                CampusArcadeMiniGameDialog(
                    gameType = CampusMiniGameType.SHUTTLE_DASH,
                    weather = CampusWeather.HARMATTAN_GOLD,
                    inventory = emptyList(),
                    onClose = {},
                    onCompleteWithReward = { reward, _ -> dashReward = reward }
                )
            }
        }
        composeTestRule.onNodeWithTag("shuttle_dash_canvas").assertIsDisplayed()
        composeTestRule.onNodeWithTag("runner_move_left").performClick()
        composeTestRule.onNodeWithTag("runner_move_right").performClick()
        composeTestRule.onNodeWithTag("runner_finish_early_button").performClick()
        composeTestRule.onNodeWithTag("claim_minigame_reward_button").performClick()
        assertEquals(CampusMiniGameType.SHUTTLE_DASH, dashReward?.gameType)
    }

    @Test
    fun odimLuckyWheelDialog_rendersCanvasAndSpinButton() {
        composeTestRule.setContent {
            MyApplicationTheme(darkTheme = true) {
                OdimLuckyWheelDialog(
                    isFreeSpin = true,
                    onDismiss = {},
                    onSpinCompleted = { _, _ -> }
                )
            }
        }
        composeTestRule.onNodeWithText("ODIM LUCKY HUSTLE WHEEL").assertIsDisplayed()
        composeTestRule.onNodeWithTag("odim_lucky_wheel_canvas").assertIsDisplayed()
        composeTestRule.onNodeWithTag("spin_lucky_wheel_now_button").assertIsDisplayed()
    }
}
