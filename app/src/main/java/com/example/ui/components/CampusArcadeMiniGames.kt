package com.example.ui.components

import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectHorizontalDragGestures
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.rememberScrollState
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.foundation.verticalScroll
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.automirrored.filled.ArrowForward
import androidx.compose.material.icons.filled.Close
import androidx.compose.material.icons.filled.EmojiEvents
import androidx.compose.material.icons.filled.Lightbulb
import androidx.compose.material.icons.filled.Timer
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.IconButton
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableLongStateOf
import androidx.compose.runtime.mutableStateListOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import androidx.compose.ui.window.Dialog
import androidx.compose.ui.window.DialogProperties
import com.example.data.CampusMiniGameType
import com.example.data.CampusSnackItem
import com.example.data.CampusWeather
import com.example.data.LionDenFunEngine
import com.example.data.MiniGameRewardResult
import com.example.ui.theme.AlertCrimson
import com.example.ui.theme.CloutCyan
import com.example.ui.theme.LionGold
import com.example.ui.theme.LionGoldBright
import com.example.ui.theme.NsukkaClayRed
import com.example.ui.theme.SanityViolet
import com.example.ui.theme.UnnDeepGreen
import com.example.ui.theme.UnnEmerald
import com.example.ui.theme.UnnMintAccent
import kotlinx.coroutines.delay
import kotlin.math.abs
import kotlin.random.Random

/**
 * Full-screen Arcade Shell hosting all 4 interactive playable mini-games.
 */
@Composable
fun CampusArcadeMiniGameDialog(
    gameType: CampusMiniGameType,
    weather: CampusWeather,
    inventory: List<String>,
    onClose: () -> Unit,
    onCompleteWithReward: (MiniGameRewardResult, Int) -> Unit // reward + extra metric (e.g. ordersServed)
) {
    val hasPastQuestions = remember(inventory) {
        inventory.any { it.contains("Past Questions", ignoreCase = true) }
    }
    val hasSpeaker = remember(inventory) {
        inventory.any { it.contains("Speaker", ignoreCase = true) || it.contains("JBL", ignoreCase = true) }
    }

    Dialog(
        onDismissRequest = onClose,
        properties = DialogProperties(usePlatformDefaultWidth = false)
    ) {
        Surface(
            modifier = Modifier
                .fillMaxSize()
                .testTag("arcade_minigame_dialog_${gameType.id}"),
            color = MaterialTheme.colorScheme.background
        ) {
            Column(
                modifier = Modifier
                    .fillMaxSize()
                    .padding(16.dp)
            ) {
                // Arcade Top Header
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Text(text = gameType.emoji, fontSize = 26.sp)
                        Spacer(modifier = Modifier.width(8.dp))
                        Column {
                            Text(
                                text = gameType.title,
                                style = MaterialTheme.typography.titleLarge,
                                color = LionGoldBright,
                                fontWeight = FontWeight.ExtraBold
                            )
                            Text(
                                text = "${weather.emoji} ${weather.bonusTag}",
                                style = MaterialTheme.typography.labelMedium,
                                color = UnnMintAccent
                            )
                        }
                    }
                    IconButton(
                        onClick = onClose,
                        modifier = Modifier.testTag("close_arcade_minigame_button")
                    ) {
                        Icon(
                            imageVector = Icons.Default.Close,
                            contentDescription = "Exit Mini-Game",
                            tint = Color.White
                        )
                    }
                }

                Spacer(modifier = Modifier.height(10.dp))

                when (gameType) {
                    CampusMiniGameType.CBT_BLITZ -> CbtExamBlitzGame(
                        weather = weather,
                        hasPastQuestions = hasPastQuestions,
                        onFinish = { reward -> onCompleteWithReward(reward, 0) }
                    )

                    CampusMiniGameType.OKPA_RUSH -> OkpaShawarmaRushGame(
                        weather = weather,
                        onFinish = { reward, ordersServed -> onCompleteWithReward(reward, ordersServed) }
                    )

                    CampusMiniGameType.AFROBEATS_DROP -> AfrobeatsRhythmDropGame(
                        weather = weather,
                        hasSpeaker = hasSpeaker,
                        onFinish = { reward -> onCompleteWithReward(reward, 0) }
                    )

                    CampusMiniGameType.SHUTTLE_DASH -> CampusShuttleDashGame(
                        weather = weather,
                        onFinish = { reward -> onCompleteWithReward(reward, 0) }
                    )
                }
            }
        }
    }
}

// =========================================================================
// MINI-GAME 1: CBT EXAM BLITZ (Timed Rapid-Fire UNN & GS Trivia + Combos)
// =========================================================================
@Composable
private fun CbtExamBlitzGame(
    weather: CampusWeather,
    hasPastQuestions: Boolean,
    onFinish: (MiniGameRewardResult) -> Unit
) {
    val questions = remember { LionDenFunEngine.cbtQuestionBank.shuffled() }
    var timeRemaining by remember { mutableIntStateOf(25) }
    var currentIdx by remember { mutableIntStateOf(0) }
    var correctCount by remember { mutableIntStateOf(0) }
    var totalAnswered by remember { mutableIntStateOf(0) }
    var streak by remember { mutableIntStateOf(0) }
    var maxCombo by remember { mutableIntStateOf(0) }
    var lifelinesLeft by remember { mutableIntStateOf(if (hasPastQuestions) 2 else 1) }
    var eliminatedIndices by remember(currentIdx) { mutableStateOf(emptySet<Int>()) }
    var flashFeedback by remember { mutableStateOf<String?>(null) }
    var flashPositive by remember { mutableStateOf(true) }
    var finishedResult by remember { mutableStateOf<MiniGameRewardResult?>(null) }

    LaunchedEffect(finishedResult) {
        if (finishedResult != null) return@LaunchedEffect
        while (timeRemaining > 0) {
            delay(1000L)
            timeRemaining -= 1
        }
        finishedResult = LionDenFunEngine.evaluateCbtBlitzReward(
            correctCount = correctCount,
            totalAnswered = totalAnswered,
            maxCombo = maxCombo,
            weather = weather
        )
    }

    if (finishedResult != null) {
        MiniGameVictoryCard(
            result = finishedResult!!,
            onClaim = { onFinish(finishedResult!!) }
        )
        return
    }

    val currentQ = questions[currentIdx % questions.size]

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState()),
        verticalArrangement = Arrangement.spacedBy(8.dp)
    ) {
        // HUD Row: Timer, Score, Streak
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Surface(
                color = if (timeRemaining <= 7) AlertCrimson else UnnEmerald,
                shape = RoundedCornerShape(12.dp)
            ) {
                Row(
                    modifier = Modifier.padding(horizontal = 12.dp, vertical = 6.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Icon(Icons.Default.Timer, contentDescription = null, tint = Color.White, modifier = Modifier.size(18.dp))
                    Spacer(modifier = Modifier.width(4.dp))
                    Text(
                        text = "${timeRemaining}s",
                        style = MaterialTheme.typography.titleMedium,
                        color = Color.White,
                        fontWeight = FontWeight.ExtraBold
                    )
                }
            }

            Text(
                text = "Correct: $correctCount • 🔥 ${streak}x",
                style = MaterialTheme.typography.titleMedium,
                color = LionGoldBright,
                fontWeight = FontWeight.Bold
            )

            OutlinedButton(
                onClick = {
                    if (lifelinesLeft > 0 && eliminatedIndices.isEmpty()) {
                        lifelinesLeft -= 1
                        val wrong = (0..3).filter { it != currentQ.correctIndex }.shuffled().take(2).toSet()
                        eliminatedIndices = wrong
                    }
                },
                enabled = lifelinesLeft > 0 && eliminatedIndices.isEmpty(),
                border = BorderStroke(1.dp, LionGold),
                contentPadding = PaddingValues(horizontal = 10.dp, vertical = 4.dp),
                modifier = Modifier.testTag("cbt_lifeline_button")
            ) {
                Icon(Icons.Default.Lightbulb, contentDescription = null, tint = LionGoldBright, modifier = Modifier.size(16.dp))
                Spacer(modifier = Modifier.width(4.dp))
                Text("50/50 ($lifelinesLeft)", color = LionGoldBright, style = MaterialTheme.typography.labelMedium)
            }
        }

        LinearProgressIndicator(
            progress = { (timeRemaining / 25f).coerceIn(0f, 1f) },
            modifier = Modifier
                .fillMaxWidth()
                .height(8.dp)
                .clip(RoundedCornerShape(4.dp)),
            color = if (timeRemaining <= 7) AlertCrimson else CloutCyan,
            trackColor = UnnDeepGreen,
            strokeCap = StrokeCap.Round
        )

        // Feedback Chip
        if (flashFeedback != null) {
            Surface(
                color = if (flashPositive) UnnMintAccent.copy(alpha = 0.2f) else AlertCrimson.copy(alpha = 0.25f),
                shape = RoundedCornerShape(10.dp),
                border = BorderStroke(1.dp, if (flashPositive) UnnMintAccent else AlertCrimson),
                modifier = Modifier.fillMaxWidth()
            ) {
                Text(
                    text = flashFeedback!!,
                    style = MaterialTheme.typography.labelLarge,
                    color = if (flashPositive) UnnMintAccent else Color(0xFFFFB4B4),
                    textAlign = TextAlign.Center,
                    modifier = Modifier.padding(8.dp)
                )
            }
        }

        // Question Terminal Card
        Card(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(18.dp),
            colors = CardDefaults.cardColors(containerColor = UnnEmerald),
            border = BorderStroke(1.5.dp, LionGold)
        ) {
            Column(modifier = Modifier.padding(14.dp), verticalArrangement = Arrangement.spacedBy(6.dp)) {
                Surface(
                    color = UnnDeepGreen,
                    shape = RoundedCornerShape(8.dp)
                ) {
                    Text(
                        text = "${currentQ.courseTag} • QUESTION ${totalAnswered + 1}",
                        style = MaterialTheme.typography.labelMedium,
                        color = LionGoldBright,
                        fontWeight = FontWeight.Bold,
                        modifier = Modifier.padding(horizontal = 10.dp, vertical = 3.dp)
                    )
                }
                Text(
                    text = currentQ.question,
                    style = MaterialTheme.typography.titleLarge,
                    color = Color.White,
                    fontWeight = FontWeight.Bold
                )
            }
        }

        // 4 Answer Options
        currentQ.options.forEachIndexed { idx, optText ->
            val isEliminated = eliminatedIndices.contains(idx)
            val optionLetter = listOf("A", "B", "C", "D")[idx]
            Button(
                onClick = {
                    totalAnswered += 1
                    if (idx == currentQ.correctIndex) {
                        correctCount += 1
                        streak += 1
                        if (streak > maxCombo) maxCombo = streak
                        flashPositive = true
                        flashFeedback = "CORRECT! +120 pts (🔥 ${streak}x Combo!)"
                    } else {
                        streak = 0
                        flashPositive = false
                        flashFeedback = "Missed! Answer: ${currentQ.options[currentQ.correctIndex]}"
                    }
                    if (totalAnswered >= 10) {
                        finishedResult = LionDenFunEngine.evaluateCbtBlitzReward(
                            correctCount = correctCount,
                            totalAnswered = totalAnswered,
                            maxCombo = maxCombo,
                            weather = weather
                        )
                    } else {
                        currentIdx += 1
                    }
                },
                enabled = !isEliminated,
                modifier = Modifier
                    .fillMaxWidth()
                    .height(50.dp)
                    .testTag("cbt_option_$idx"),
                shape = RoundedCornerShape(14.dp),
                colors = ButtonDefaults.buttonColors(
                    containerColor = MaterialTheme.colorScheme.surfaceVariant,
                    contentColor = Color.White
                ),
                border = BorderStroke(1.dp, LionGold.copy(alpha = 0.5f))
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Surface(
                        color = LionGold,
                        shape = CircleShape,
                        modifier = Modifier.size(28.dp)
                    ) {
                        Box(contentAlignment = Alignment.Center) {
                            Text(
                                text = optionLetter,
                                color = UnnDeepGreen,
                                fontWeight = FontWeight.ExtraBold
                            )
                        }
                    }
                    Spacer(modifier = Modifier.width(12.dp))
                    Text(
                        text = if (isEliminated) "--- Eliminated by Past Qs ---" else optText,
                        style = MaterialTheme.typography.titleMedium,
                        color = if (isEliminated) Color.Gray else Color.White
                    )
                }
            }
        }

        Spacer(modifier = Modifier.height(6.dp))
        OutlinedButton(
            onClick = {
                finishedResult = LionDenFunEngine.evaluateCbtBlitzReward(
                    correctCount = correctCount,
                    totalAnswered = totalAnswered.coerceAtLeast(1),
                    maxCombo = maxCombo,
                    weather = weather
                )
            },
            modifier = Modifier
                .fillMaxWidth()
                .testTag("cbt_finish_early_button"),
            border = BorderStroke(1.dp, UnnMintAccent)
        ) {
            Text("Submit CBT Script Early", color = UnnMintAccent)
        }
    }
}

// =========================================================================
// MINI-GAME 2: OKPA & SHAWARMA RUSH (SUB Food Stall Order Kitchen)
// =========================================================================
@Composable
private fun OkpaShawarmaRushGame(
    weather: CampusWeather,
    onFinish: (MiniGameRewardResult, Int) -> Unit
) {
    var shiftTimeLeft by remember { mutableIntStateOf(28) }
    var orderCounter by remember { mutableIntStateOf(0) }
    var currentOrder by remember { mutableStateOf(LionDenFunEngine.generateSnackOrder(0, 0)) }
    var orderTimeLeft by remember { mutableFloatStateOf(currentOrder.maxTimeSec) }
    var trayProgress by remember { mutableIntStateOf(0) }
    var ordersServed by remember { mutableIntStateOf(0) }
    var combo by remember { mutableIntStateOf(0) }
    var maxCombo by remember { mutableIntStateOf(0) }
    var cashEarned by remember { mutableLongStateOf(0L) }
    var statusPop by remember { mutableStateOf("Tap the exact food items in order to serve fast!") }
    var finishedResult by remember { mutableStateOf<MiniGameRewardResult?>(null) }

    // Main shift countdown
    LaunchedEffect(finishedResult) {
        if (finishedResult != null) return@LaunchedEffect
        while (shiftTimeLeft > 0) {
            delay(1000L)
            shiftTimeLeft -= 1
        }
        finishedResult = LionDenFunEngine.evaluateOkpaRushReward(
            ordersServed = ordersServed,
            maxCombo = maxCombo,
            rawCashEarned = cashEarned,
            weather = weather
        )
    }

    // Customer patience bar ticker
    LaunchedEffect(currentOrder.id, finishedResult) {
        if (finishedResult != null) return@LaunchedEffect
        orderTimeLeft = currentOrder.maxTimeSec
        while (orderTimeLeft > 0f && finishedResult == null) {
            delay(100L)
            orderTimeLeft = (orderTimeLeft - 0.1f).coerceAtLeast(0f)
        }
        if (orderTimeLeft <= 0f && finishedResult == null) {
            combo = 0
            statusPop = "${currentOrder.customerName} left the queue! Next customer stepping up..."
            orderCounter += 1
            currentOrder = LionDenFunEngine.generateSnackOrder(orderCounter, ordersServed)
            trayProgress = 0
        }
    }

    if (finishedResult != null) {
        MiniGameVictoryCard(
            result = finishedResult!!,
            onClaim = { onFinish(finishedResult!!, ordersServed) }
        )
        return
    }

    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState()),
        verticalArrangement = Arrangement.spacedBy(12.dp)
    ) {
        // HUD Row
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Surface(
                color = if (shiftTimeLeft <= 7) AlertCrimson else UnnEmerald,
                shape = RoundedCornerShape(12.dp)
            ) {
                Text(
                    text = "⏱️ ${shiftTimeLeft}s",
                    style = MaterialTheme.typography.titleMedium,
                    color = Color.White,
                    fontWeight = FontWeight.ExtraBold,
                    modifier = Modifier.padding(horizontal = 12.dp, vertical = 6.dp)
                )
            }
            Text(
                text = "Served: $ordersServed • 🔥 ${combo}x",
                style = MaterialTheme.typography.titleMedium,
                color = UnnMintAccent,
                fontWeight = FontWeight.Bold
            )
            Text(
                text = "₦${String.format("%,d", cashEarned)}",
                style = MaterialTheme.typography.titleLarge,
                color = LionGoldBright,
                fontWeight = FontWeight.ExtraBold
            )
        }

        // Active Customer Order Ticket
        Card(
            modifier = Modifier.fillMaxWidth(),
            shape = RoundedCornerShape(20.dp),
            colors = CardDefaults.cardColors(containerColor = UnnEmerald),
            border = BorderStroke(1.5.dp, LionGold)
        ) {
            Column(
                modifier = Modifier.padding(16.dp),
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.SpaceBetween,
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Row(verticalAlignment = Alignment.CenterVertically) {
                        Text(text = currentOrder.customerEmoji, fontSize = 30.sp)
                        Spacer(modifier = Modifier.width(8.dp))
                        Column {
                            Text(
                                text = currentOrder.customerName,
                                style = MaterialTheme.typography.titleLarge,
                                color = Color.White,
                                fontWeight = FontWeight.Bold
                            )
                            Text(
                                text = "Wants these in exact order:",
                                style = MaterialTheme.typography.labelMedium,
                                color = LionGoldBright
                            )
                        }
                    }
                    Text(
                        text = "${String.format("%.1f", orderTimeLeft)}s",
                        style = MaterialTheme.typography.titleMedium,
                        color = if (orderTimeLeft < 3f) AlertCrimson else LionGoldBright,
                        fontWeight = FontWeight.Bold
                    )
                }

                LinearProgressIndicator(
                    progress = { (orderTimeLeft / currentOrder.maxTimeSec).coerceIn(0f, 1f) },
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(7.dp)
                        .clip(RoundedCornerShape(4.dp)),
                    color = if (orderTimeLeft < 3f) AlertCrimson else LionGold,
                    trackColor = UnnDeepGreen,
                    strokeCap = StrokeCap.Round
                )

                // Requested Food Sequence Tray
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(8.dp)
                ) {
                    currentOrder.items.forEachIndexed { idx, item ->
                        val isFilled = idx < trayProgress
                        val isNext = idx == trayProgress
                        Surface(
                            modifier = Modifier.weight(1f),
                            shape = RoundedCornerShape(14.dp),
                            color = when {
                                isFilled -> UnnMintAccent.copy(alpha = 0.25f)
                                isNext -> LionGold.copy(alpha = 0.24f)
                                else -> UnnDeepGreen
                            },
                            border = BorderStroke(
                                width = if (isNext) 2.dp else 1.dp,
                                color = when {
                                    isFilled -> UnnMintAccent
                                    isNext -> LionGoldBright
                                    else -> Color.White.copy(alpha = 0.2f)
                                }
                            )
                        ) {
                            Column(
                                modifier = Modifier.padding(vertical = 10.dp, horizontal = 4.dp),
                                horizontalAlignment = Alignment.CenterHorizontally
                            ) {
                                Text(text = if (isFilled) "✅" else item.emoji, fontSize = 24.sp)
                                Text(
                                    text = item.label,
                                    style = MaterialTheme.typography.labelMedium,
                                    color = if (isFilled) UnnMintAccent else Color.White,
                                    fontSize = 10.sp,
                                    textAlign = TextAlign.Center,
                                    maxLines = 1
                                )
                            }
                        }
                    }
                }
            }
        }

        Surface(
            color = UnnDeepGreen,
            shape = RoundedCornerShape(12.dp),
            modifier = Modifier.fillMaxWidth()
        ) {
            Text(
                text = statusPop,
                style = MaterialTheme.typography.labelLarge,
                color = LionGoldBright,
                textAlign = TextAlign.Center,
                modifier = Modifier.padding(10.dp)
            )
        }

        // 2x3 Kitchen Serving Pad Grid
        val snacks = CampusSnackItem.entries
        Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
            snacks.chunked(2).forEach { pair ->
                Row(
                    modifier = Modifier.fillMaxWidth(),
                    horizontalArrangement = Arrangement.spacedBy(10.dp)
                ) {
                    pair.forEach { snack ->
                        Surface(
                            modifier = Modifier
                                .weight(1f)
                                .height(74.dp)
                                .clickable {
                                    val expected = currentOrder.items.getOrNull(trayProgress)
                                    if (expected == snack) {
                                        val nextProg = trayProgress + 1
                                        if (nextProg >= currentOrder.items.size) {
                                            // Order complete!
                                            val orderPay = currentOrder.items.sumOf { it.priceNaira }
                                            ordersServed += 1
                                            combo += 1
                                            if (combo > maxCombo) maxCombo = combo
                                            val bonus = if (combo >= 3) 600L else 0L
                                            cashEarned += orderPay + bonus
                                            statusPop = "SERVED ${currentOrder.customerName}! +₦${orderPay + bonus} (🔥 ${combo}x Combo!)"
                                            orderCounter += 1
                                            currentOrder = LionDenFunEngine.generateSnackOrder(orderCounter, ordersServed)
                                            trayProgress = 0
                                        } else {
                                            trayProgress = nextProg
                                            statusPop = "Added ${snack.label}! Keep tapping!"
                                        }
                                    } else {
                                        combo = 0
                                        trayProgress = 0
                                        statusPop = "Oops! Wrong item — expected ${expected?.label}. Tray reset!"
                                    }
                                }
                                .testTag("okpa_rush_item_${snack.name.lowercase()}"),
                            shape = RoundedCornerShape(16.dp),
                            color = MaterialTheme.colorScheme.surfaceVariant,
                            border = BorderStroke(1.2.dp, LionGold.copy(alpha = 0.6f))
                        ) {
                            Row(
                                modifier = Modifier
                                    .fillMaxSize()
                                    .padding(horizontal = 12.dp),
                                verticalAlignment = Alignment.CenterVertically,
                                horizontalArrangement = Arrangement.Center
                            ) {
                                Text(text = snack.emoji, fontSize = 28.sp)
                                Spacer(modifier = Modifier.width(8.dp))
                                Column {
                                    Text(
                                        text = snack.label,
                                        style = MaterialTheme.typography.titleMedium,
                                        color = Color.White,
                                        fontWeight = FontWeight.Bold
                                    )
                                    Text(
                                        text = "₦${snack.priceNaira}",
                                        style = MaterialTheme.typography.labelMedium,
                                        color = LionGoldBright
                                    )
                                }
                            }
                        }
                    }
                }
            }
        }

        OutlinedButton(
            onClick = {
                finishedResult = LionDenFunEngine.evaluateOkpaRushReward(
                    ordersServed = ordersServed,
                    maxCombo = maxCombo,
                    rawCashEarned = cashEarned,
                    weather = weather
                )
            },
            modifier = Modifier
                .fillMaxWidth()
                .testTag("okpa_rush_cashout_button"),
            border = BorderStroke(1.dp, LionGold)
        ) {
            Text("Close Stall & Cash Out Now", color = LionGoldBright)
        }
    }
}

// =========================================================================
// MINI-GAME 3: AFROBEATS RHYTHM DROP (4-Lane Falling-Note DJ Canvas)
// =========================================================================
private data class FallingBeatNote(
    val id: Int,
    val lane: Int, // 0..3
    var yFraction: Float
)

@Composable
private fun AfrobeatsRhythmDropGame(
    weather: CampusWeather,
    hasSpeaker: Boolean,
    onFinish: (MiniGameRewardResult) -> Unit
) {
    var timeRemaining by remember { mutableIntStateOf(20) }
    var perfectHits by remember { mutableIntStateOf(0) }
    var greatHits by remember { mutableIntStateOf(0) }
    var combo by remember { mutableIntStateOf(0) }
    var maxCombo by remember { mutableIntStateOf(0) }
    var lastJudgement by remember { mutableStateOf("Tap glowing pads when beats hit the Gold Line!") }
    var lastHitLane by remember { mutableIntStateOf(-1) }
    var frameTick by remember { mutableIntStateOf(0) }
    var finishedResult by remember { mutableStateOf<MiniGameRewardResult?>(null) }

    val notes = remember { mutableStateListOf<FallingBeatNote>() }
    val laneColors = remember { listOf(LionGold, UnnMintAccent, CloutCyan, SanityViolet) }
    val laneLabels = remember { listOf("KICK", "LOG", "SHAKE", "VIBE") }

    // 60fps-style rhythm loop (~30ms ticks)
    LaunchedEffect(finishedResult) {
        if (finishedResult != null) return@LaunchedEffect
        var elapsedMs = 0L
        var spawnAccum = 0L
        var nextNoteId = 1
        // Seed initial note immediately so canvas feels alive right away
        notes.add(FallingBeatNote(id = nextNoteId++, lane = Random.nextInt(4), yFraction = 0.25f))

        while (elapsedMs < 20_000L && finishedResult == null) {
            delay(32L)
            elapsedMs += 32L
            spawnAccum += 32L
            timeRemaining = ((20_000L - elapsedMs) / 1000L).toInt().coerceAtLeast(0)

            // Spawn beat note every 480ms
            if (spawnAccum >= 480L) {
                spawnAccum = 0L
                notes.add(FallingBeatNote(id = nextNoteId++, lane = Random.nextInt(4), yFraction = 0.0f))
            }

            // Advance falling notes
            val toRemove = mutableListOf<FallingBeatNote>()
            for (n in notes) {
                n.yFraction += 0.024f
                if (n.yFraction > 1.03f) {
                    toRemove.add(n)
                    combo = 0
                }
            }
            if (toRemove.isNotEmpty()) {
                notes.removeAll(toRemove)
            }
            frameTick += 1
        }
        if (finishedResult == null) {
            finishedResult = LionDenFunEngine.evaluateAfrobeatsDropReward(
                perfectHits = perfectHits,
                greatHits = greatHits,
                maxCombo = maxCombo,
                hasSpeakerGear = hasSpeaker,
                weather = weather
            )
        }
    }

    if (finishedResult != null) {
        MiniGameVictoryCard(
            result = finishedResult!!,
            onClaim = { onFinish(finishedResult!!) }
        )
        return
    }

    Column(
        modifier = Modifier.fillMaxSize(),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = "⏱️ ${timeRemaining}s",
                style = MaterialTheme.typography.titleMedium,
                color = LionGoldBright,
                fontWeight = FontWeight.ExtraBold
            )
            Text(
                text = "Perfect: $perfectHits • 🔥 ${combo}x",
                style = MaterialTheme.typography.titleMedium,
                color = UnnMintAccent,
                fontWeight = FontWeight.Bold
            )
            if (hasSpeaker) {
                Surface(color = CloutCyan.copy(alpha = 0.2f), shape = RoundedCornerShape(8.dp)) {
                    Text(
                        text = "🔊 JBL +5",
                        style = MaterialTheme.typography.labelMedium,
                        color = CloutCyan,
                        modifier = Modifier.padding(horizontal = 8.dp, vertical = 3.dp)
                    )
                }
            }
        }

        Surface(
            color = UnnDeepGreen,
            shape = RoundedCornerShape(10.dp),
            modifier = Modifier.fillMaxWidth()
        ) {
            Text(
                text = lastJudgement,
                style = MaterialTheme.typography.labelLarge,
                color = LionGoldBright,
                textAlign = TextAlign.Center,
                modifier = Modifier.padding(8.dp)
            )
        }

        // Falling Rhythm Highway Canvas
        Card(
            modifier = Modifier
                .fillMaxWidth()
                .weight(1f)
                .testTag("afrobeats_rhythm_canvas"),
            shape = RoundedCornerShape(20.dp),
            border = BorderStroke(1.5.dp, SanityViolet)
        ) {
            Canvas(
                modifier = Modifier
                    .fillMaxSize()
                    .background(
                        Brush.verticalGradient(
                            listOf(Color(0xFF061611), Color(0xFF0F1B33), Color(0xFF1A1038))
                        )
                    )
            ) {
                val trigger = frameTick // bind redraw to tick
                val w = size.width
                val h = size.height
                val laneW = w / 4f
                val hitY = h * 0.84f

                // Lane dividers
                for (i in 1..3) {
                    drawLine(
                        color = Color.White.copy(alpha = 0.14f),
                        start = Offset(laneW * i, 0f),
                        end = Offset(laneW * i, h),
                        strokeWidth = 2f
                    )
                }

                // Active hit lane flash
                if (lastHitLane in 0..3 && trigger >= 0) {
                    drawRect(
                        color = laneColors[lastHitLane].copy(alpha = 0.14f),
                        topLeft = Offset(laneW * lastHitLane, 0f),
                        size = Size(laneW, h)
                    )
                }

                // Golden Target Hit Line & Lane Rings
                drawLine(
                    color = LionGoldBright,
                    start = Offset(0f, hitY),
                    end = Offset(w, hitY),
                    strokeWidth = 5f
                )
                for (lane in 0..3) {
                    drawCircle(
                        color = laneColors[lane].copy(alpha = 0.55f),
                        radius = 22f,
                        center = Offset(laneW * lane + laneW / 2f, hitY),
                        style = Stroke(width = 4f)
                    )
                }

                // Draw Falling Beat Notes
                notes.forEach { note ->
                    val cx = laneW * note.lane + laneW / 2f
                    val cy = note.yFraction * h
                    val c = laneColors[note.lane]
                    drawCircle(color = c.copy(alpha = 0.3f), radius = 26f, center = Offset(cx, cy))
                    drawCircle(color = c, radius = 17f, center = Offset(cx, cy))
                    drawCircle(color = Color.White, radius = 7f, center = Offset(cx, cy))
                }
            }
        }

        // 4 Tactile DJ Drum Pads
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(8.dp)
        ) {
            for (lane in 0..3) {
                val c = laneColors[lane]
                Button(
                    onClick = {
                        lastHitLane = lane
                        val candidate = notes
                            .filter { it.lane == lane }
                            .minByOrNull { abs(it.yFraction - 0.84f) }
                        if (candidate != null) {
                            val grade = LionDenFunEngine.judgeRhythmTap(candidate.yFraction)
                            when (grade) {
                                LionDenFunEngine.RhythmHitGrade.PERFECT -> {
                                    notes.remove(candidate)
                                    perfectHits += 1
                                    combo += 1
                                    if (combo > maxCombo) maxCombo = combo
                                    lastJudgement = "PERFECT! 🔥 (${combo}x Fever!)"
                                }
                                LionDenFunEngine.RhythmHitGrade.GREAT -> {
                                    notes.remove(candidate)
                                    greatHits += 1
                                    combo += 1
                                    if (combo > maxCombo) maxCombo = combo
                                    lastJudgement = "GREAT! ✨ (${combo}x Combo)"
                                }
                                LionDenFunEngine.RhythmHitGrade.MISS -> {
                                    combo = 0
                                    lastJudgement = "Too early/late! Wait for the Gold Line!"
                                }
                            }
                        } else {
                            combo = 0
                            lastJudgement = "Missed beat — watch the lane!"
                        }
                    },
                    modifier = Modifier
                        .weight(1f)
                        .height(64.dp)
                        .testTag("rhythm_pad_$lane"),
                    shape = RoundedCornerShape(16.dp),
                    colors = ButtonDefaults.buttonColors(
                        containerColor = c,
                        contentColor = UnnDeepGreen
                    ),
                    contentPadding = PaddingValues(4.dp)
                ) {
                    Text(
                        text = laneLabels[lane],
                        style = MaterialTheme.typography.labelLarge,
                        fontWeight = FontWeight.ExtraBold
                    )
                }
            }
        }

        OutlinedButton(
            onClick = {
                finishedResult = LionDenFunEngine.evaluateAfrobeatsDropReward(
                    perfectHits = perfectHits,
                    greatHits = greatHits,
                    maxCombo = maxCombo,
                    hasSpeakerGear = hasSpeaker,
                    weather = weather
                )
            },
            modifier = Modifier
                .fillMaxWidth()
                .testTag("rhythm_finish_early_button"),
            border = BorderStroke(1.dp, SanityViolet)
        ) {
            Text("Drop Mic & Collect Hype", color = SanityViolet)
        }
    }
}

// =========================================================================
// MINI-GAME 4: CAMPUS SHUTTLE DASH (3-Lane UNN Road Runner Canvas)
// =========================================================================
private data class RoadEntity(
    val id: Int,
    val lane: Int, // 0, 1, 2
    var yFraction: Float,
    val isHazard: Boolean,
    val kindLabel: String
)

@Composable
private fun CampusShuttleDashGame(
    weather: CampusWeather,
    onFinish: (MiniGameRewardResult) -> Unit
) {
    var timeRemaining by remember { mutableIntStateOf(20) }
    var playerLane by remember { mutableIntStateOf(1) }
    var collectiblesGrabbed by remember { mutableIntStateOf(0) }
    var crashes by remember { mutableIntStateOf(0) }
    var distanceScore by remember { mutableIntStateOf(0) }
    var roadScroll by remember { mutableFloatStateOf(0f) }
    var hudAlert by remember { mutableStateOf("Dodge Red Shuttles 🚌 — Grab Gold Okpa & Buckets!") }
    var frameTick by remember { mutableIntStateOf(0) }
    var finishedResult by remember { mutableStateOf<MiniGameRewardResult?>(null) }

    val entities = remember { mutableStateListOf<RoadEntity>() }

    LaunchedEffect(finishedResult) {
        if (finishedResult != null) return@LaunchedEffect
        var elapsedMs = 0L
        var spawnAccum = 0L
        var nextId = 1

        while (elapsedMs < 20_000L && finishedResult == null) {
            delay(32L)
            elapsedMs += 32L
            spawnAccum += 32L
            timeRemaining = ((20_000L - elapsedMs) / 1000L).toInt().coerceAtLeast(0)
            distanceScore += 3
            roadScroll = (roadScroll + 0.04f) % 1f

            if (spawnAccum >= 520L) {
                spawnAccum = 0L
                val isHazard = Random.nextFloat() < 0.56f
                val lane = Random.nextInt(3)
                val label = if (isHazard) {
                    if (Random.nextBoolean()) "SHUTTLE" else "PORTER"
                } else {
                    listOf("OKPA", "BUCKET", "NOTES").random()
                }
                entities.add(RoadEntity(nextId++, lane, -0.05f, isHazard, label))
            }

            val toRemove = mutableListOf<RoadEntity>()
            for (ent in entities) {
                ent.yFraction += 0.026f
                // Collision check near player y = 0.82f
                if (ent.lane == playerLane && ent.yFraction in 0.74f..0.89f) {
                    toRemove.add(ent)
                    if (ent.isHazard) {
                        crashes += 1
                        hudAlert = "WHOA! Dodged late — bumped a ${ent.kindLabel}!"
                    } else {
                        collectiblesGrabbed += 1
                        hudAlert = "GRABBED ${ent.kindLabel}! (+120 pts)"
                    }
                } else if (ent.yFraction > 1.05f) {
                    toRemove.add(ent)
                }
            }
            if (toRemove.isNotEmpty()) entities.removeAll(toRemove)
            frameTick += 1
        }
        if (finishedResult == null) {
            finishedResult = LionDenFunEngine.evaluateShuttleDashReward(
                collectiblesGrabbed = collectiblesGrabbed,
                distanceScore = distanceScore,
                crashes = crashes,
                weather = weather
            )
        }
    }

    if (finishedResult != null) {
        MiniGameVictoryCard(
            result = finishedResult!!,
            onClaim = { onFinish(finishedResult!!) }
        )
        return
    }

    Column(
        modifier = Modifier.fillMaxSize(),
        verticalArrangement = Arrangement.spacedBy(10.dp)
    ) {
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Text(
                text = "⏱️ ${timeRemaining}s",
                style = MaterialTheme.typography.titleMedium,
                color = LionGoldBright,
                fontWeight = FontWeight.ExtraBold
            )
            Text(
                text = "Loot: $collectiblesGrabbed • ${distanceScore}m",
                style = MaterialTheme.typography.titleMedium,
                color = UnnMintAccent,
                fontWeight = FontWeight.Bold
            )
            Text(
                text = "Hits: $crashes",
                style = MaterialTheme.typography.titleMedium,
                color = if (crashes > 0) AlertCrimson else Color.White,
                fontWeight = FontWeight.Bold
            )
        }

        Surface(
            color = UnnDeepGreen,
            shape = RoundedCornerShape(10.dp),
            modifier = Modifier.fillMaxWidth()
        ) {
            Text(
                text = hudAlert,
                style = MaterialTheme.typography.labelLarge,
                color = LionGoldBright,
                textAlign = TextAlign.Center,
                modifier = Modifier.padding(8.dp)
            )
        }

        // 3-Lane UNN Road Runner Canvas (supports swipe or buttons)
        Card(
            modifier = Modifier
                .fillMaxWidth()
                .weight(1f)
                .pointerInput(Unit) {
                    var dragSum = 0f
                    detectHorizontalDragGestures(
                        onDragEnd = {
                            if (dragSum < -40f) playerLane = (playerLane - 1).coerceAtLeast(0)
                            else if (dragSum > 40f) playerLane = (playerLane + 1).coerceAtMost(2)
                            dragSum = 0f
                        },
                        onHorizontalDrag = { _, delta -> dragSum += delta }
                    )
                }
                .testTag("shuttle_dash_canvas"),
            shape = RoundedCornerShape(20.dp),
            border = BorderStroke(1.5.dp, UnnMintAccent)
        ) {
            Canvas(
                modifier = Modifier
                    .fillMaxSize()
                    .background(Color(0xFF14241D))
            ) {
                val tick = frameTick
                val w = size.width
                val h = size.height
                val laneW = w / 3f

                // Nsukka red-earth side curbs
                drawRect(color = NsukkaClayRed.copy(alpha = 0.7f), topLeft = Offset.Zero, size = Size(14f, h))
                drawRect(color = NsukkaClayRed.copy(alpha = 0.7f), topLeft = Offset(w - 14f, 0f), size = Size(14f, h))

                // Animated dashed lane markings
                if (tick >= 0) {
                    val dashStep = h / 6f
                    for (div in 1..2) {
                        val x = laneW * div
                        for (k in -1..6) {
                            val yStart = (k + roadScroll) * dashStep
                            drawLine(
                                color = Color.White.copy(alpha = 0.35f),
                                start = Offset(x, yStart),
                                end = Offset(x, yStart + dashStep * 0.45f),
                                strokeWidth = 4f
                            )
                        }
                    }
                }

                // Draw Entities (Hazards = Red Shuttle Boxes, Loot = Glowing Gold Orbs)
                entities.forEach { ent ->
                    val cx = laneW * ent.lane + laneW / 2f
                    val cy = ent.yFraction * h
                    if (ent.isHazard) {
                        drawRoundRect(
                            color = AlertCrimson,
                            topLeft = Offset(cx - 28f, cy - 36f),
                            size = Size(56f, 72f),
                            cornerRadius = CornerRadius(14f, 14f)
                        )
                        // Windshield
                        drawRoundRect(
                            color = Color(0xFF1E293B),
                            topLeft = Offset(cx - 20f, cy + 8f),
                            size = Size(40f, 18f),
                            cornerRadius = CornerRadius(6f, 6f)
                        )
                    } else {
                        drawCircle(
                            color = LionGoldBright.copy(alpha = 0.32f),
                            radius = 28f,
                            center = Offset(cx, cy)
                        )
                        drawCircle(
                            color = LionGold,
                            radius = 18f,
                            center = Offset(cx, cy)
                        )
                        drawCircle(
                            color = UnnDeepGreen,
                            radius = 7f,
                            center = Offset(cx, cy)
                        )
                    }
                }

                // Draw Player Lion Runner Token
                val playerCx = laneW * playerLane + laneW / 2f
                val playerCy = h * 0.82f
                drawCircle(
                    color = UnnMintAccent.copy(alpha = 0.35f),
                    radius = 34f,
                    center = Offset(playerCx, playerCy)
                )
                drawCircle(
                    color = UnnMintAccent,
                    radius = 22f,
                    center = Offset(playerCx, playerCy)
                )
                drawCircle(
                    color = UnnDeepGreen,
                    radius = 11f,
                    center = Offset(playerCx, playerCy)
                )
            }
        }

        // Tactile Left / Right Lane Controls
        Row(
            modifier = Modifier.fillMaxWidth(),
            horizontalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Button(
                onClick = { playerLane = (playerLane - 1).coerceAtLeast(0) },
                modifier = Modifier
                    .weight(1f)
                    .height(60.dp)
                    .testTag("runner_move_left"),
                shape = RoundedCornerShape(16.dp),
                colors = ButtonDefaults.buttonColors(
                    containerColor = UnnEmerald,
                    contentColor = Color.White
                )
            ) {
                Icon(Icons.AutoMirrored.Filled.ArrowBack, contentDescription = "Move Left")
                Spacer(modifier = Modifier.width(6.dp))
                Text("LEFT LANE", fontWeight = FontWeight.ExtraBold)
            }

            Button(
                onClick = { playerLane = (playerLane + 1).coerceAtMost(2) },
                modifier = Modifier
                    .weight(1f)
                    .height(60.dp)
                    .testTag("runner_move_right"),
                shape = RoundedCornerShape(16.dp),
                colors = ButtonDefaults.buttonColors(
                    containerColor = UnnEmerald,
                    contentColor = Color.White
                )
            ) {
                Text("RIGHT LANE", fontWeight = FontWeight.ExtraBold)
                Spacer(modifier = Modifier.width(6.dp))
                Icon(Icons.AutoMirrored.Filled.ArrowForward, contentDescription = "Move Right")
            }
        }

        OutlinedButton(
            onClick = {
                finishedResult = LionDenFunEngine.evaluateShuttleDashReward(
                    collectiblesGrabbed = collectiblesGrabbed,
                    distanceScore = distanceScore,
                    crashes = crashes,
                    weather = weather
                )
            },
            modifier = Modifier
                .fillMaxWidth()
                .testTag("runner_finish_early_button"),
            border = BorderStroke(1.dp, UnnMintAccent)
        ) {
            Text("Finish Sprint & Collect Rewards", color = UnnMintAccent)
        }
    }
}

// =========================================================================
// SHARED VICTORY TROPHY & REWARD CLAIM CARD
// =========================================================================
@Composable
private fun MiniGameVictoryCard(
    result: MiniGameRewardResult,
    onClaim: () -> Unit
) {
    val rankColor = when (result.rankGrade) {
        "S" -> LionGoldBright
        "A" -> UnnMintAccent
        "B" -> CloutCyan
        else -> Color.White
    }
    Column(
        modifier = Modifier
            .fillMaxSize()
            .verticalScroll(rememberScrollState()),
        verticalArrangement = Arrangement.Center,
        horizontalAlignment = Alignment.CenterHorizontally
    ) {
        Card(
            modifier = Modifier
                .fillMaxWidth()
                .testTag("minigame_victory_card"),
            shape = RoundedCornerShape(24.dp),
            colors = CardDefaults.cardColors(containerColor = UnnEmerald),
            border = BorderStroke(2.dp, LionGoldBright)
        ) {
            Column(
                modifier = Modifier.padding(18.dp),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                Icon(
                    imageVector = Icons.Default.EmojiEvents,
                    contentDescription = null,
                    tint = LionGoldBright,
                    modifier = Modifier.size(44.dp)
                )
                Text(
                    text = "RANK ${result.rankGrade} • ${result.score} PTS",
                    style = MaterialTheme.typography.headlineLarge,
                    color = rankColor,
                    fontWeight = FontWeight.ExtraBold
                )
                Text(
                    text = result.summaryText,
                    style = MaterialTheme.typography.bodyLarge,
                    color = Color.White,
                    textAlign = TextAlign.Center
                )
                if (result.badgeAwarded != null) {
                    Surface(
                        color = LionGold.copy(alpha = 0.22f),
                        shape = RoundedCornerShape(50),
                        border = BorderStroke(1.dp, LionGoldBright)
                    ) {
                        Text(
                            text = "🏅 Badge Unlocked: ${result.badgeAwarded}",
                            style = MaterialTheme.typography.labelLarge,
                            color = LionGoldBright,
                            fontWeight = FontWeight.Bold,
                            modifier = Modifier.padding(horizontal = 14.dp, vertical = 6.dp)
                        )
                    }
                }
                Spacer(modifier = Modifier.height(8.dp))
                Button(
                    onClick = onClaim,
                    modifier = Modifier
                        .fillMaxWidth()
                        .height(54.dp)
                        .testTag("claim_minigame_reward_button"),
                    shape = RoundedCornerShape(16.dp),
                    colors = ButtonDefaults.buttonColors(
                        containerColor = LionGold,
                        contentColor = UnnDeepGreen
                    )
                ) {
                    Text(
                        text = "Claim Sim Rewards & Continue!",
                        style = MaterialTheme.typography.titleMedium,
                        fontWeight = FontWeight.ExtraBold
                    )
                }
            }
        }
    }
}
