package com.example.ui.components

import androidx.compose.animation.AnimatedContent
import androidx.compose.animation.AnimatedVisibility
import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.FastOutSlowInEasing
import androidx.compose.animation.core.LinearEasing
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.spring
import androidx.compose.animation.core.tween
import androidx.compose.animation.fadeIn
import androidx.compose.animation.fadeOut
import androidx.compose.animation.scaleIn
import androidx.compose.animation.slideInVertically
import androidx.compose.animation.togetherWith
import androidx.compose.foundation.BorderStroke
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.clickable
import androidx.compose.foundation.gestures.detectHorizontalDragGestures
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.ExperimentalLayoutApi
import androidx.compose.foundation.layout.FlowRow
import androidx.compose.foundation.layout.PaddingValues
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.CircleShape
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.automirrored.filled.ArrowBack
import androidx.compose.material.icons.automirrored.filled.ArrowForward
import androidx.compose.material.icons.filled.AutoAwesome
import androidx.compose.material.icons.filled.Casino
import androidx.compose.material.icons.filled.CheckCircle
import androidx.compose.material.icons.filled.EmojiEvents
import androidx.compose.material.icons.filled.LocalFireDepartment
import androidx.compose.material.icons.filled.PlayArrow
import androidx.compose.material.icons.filled.SportsEsports
import androidx.compose.material3.AlertDialog
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Card
import androidx.compose.material3.CardDefaults
import androidx.compose.material3.Icon
import androidx.compose.material3.LinearProgressIndicator
import androidx.compose.material3.MaterialTheme
import androidx.compose.material3.OutlinedButton
import androidx.compose.material3.Surface
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.rotate
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.testTag
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextOverflow
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import com.example.data.CampusMiniGameType
import com.example.data.CampusSwipeCard
import com.example.data.CampusWeather
import com.example.data.LionDenFunEngine
import com.example.data.LuckyWheelSegment
import com.example.data.MissionProgressSnapshot
import com.example.data.StatCelebrationBanner
import com.example.data.StudentCareer
import com.example.ui.theme.AlertCrimson
import com.example.ui.theme.CloutCyan
import com.example.ui.theme.LionAmber
import com.example.ui.theme.LionGold
import com.example.ui.theme.LionGoldBright
import com.example.ui.theme.NsukkaClayRed
import com.example.ui.theme.SanityViolet
import com.example.ui.theme.UnnDeepGreen
import com.example.ui.theme.UnnEmerald
import com.example.ui.theme.UnnForestGreen
import com.example.ui.theme.UnnMintAccent
import kotlinx.coroutines.delay
import kotlinx.coroutines.launch
import kotlin.math.abs
import kotlin.math.cos
import kotlin.math.sin
import kotlin.random.Random

/**
 * Living Animated UNN Campus Hero with reactive Student Avatar (shows equipped drip & mood)
 * plus live animated Campus Weather particles.
 */
@Composable
fun LivingCampusHeroCard(
    career: StudentCareer,
    activeClique: String,
    weather: CampusWeather,
    swipeStreak: Int,
    modifier: Modifier = Modifier
) {
    val infiniteTransition = rememberInfiniteTransition(label = "living_hero")
    val weatherPhase by infiniteTransition.animateFloat(
        initialValue = 0f,
        targetValue = 1f,
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = 4200, easing = LinearEasing),
            repeatMode = RepeatMode.Restart
        ),
        label = "weather_phase"
    )
    val avatarBob by infiniteTransition.animateFloat(
        initialValue = -3f,
        targetValue = 3f,
        animationSpec = infiniteRepeatable(
            animation = tween(durationMillis = 1600, easing = FastOutSlowInEasing),
            repeatMode = RepeatMode.Reverse
        ),
        label = "avatar_bob"
    )

    val hasVarsityJacket = remember(career.inventory) {
        career.inventory.any { it.contains("Jacket", true) || it.contains("Varsity", true) }
    }
    val hasSenatorCap = remember(career.inventory, career.sugOffice) {
        career.sugOffice != "None" || career.inventory.any { it.contains("Cap", true) || it.contains("Megaphone", true) }
    }
    val hasSpeaker = remember(career.inventory) {
        career.inventory.any { it.contains("Speaker", true) || it.contains("JBL", true) }
    }

    val skyColors = when (weather) {
        CampusWeather.HARMATTAN_GOLD -> listOf(Color(0xFF0A2E1E), Color(0xFF1A4D33), Color(0xFF3E4B26))
        CampusWeather.NSUKKA_STORM -> listOf(Color(0xFF071B26), Color(0xFF0E3440), Color(0xFF14453D))
        CampusWeather.ELECTION_FEVER -> listOf(Color(0xFF1B1F3B), Color(0xFF0B3D26), Color(0xFF2B4C2E))
        CampusWeather.CARNIVAL_VIBE -> listOf(Color(0xFF28183D), Color(0xFF144B3A), Color(0xFF42271D))
        CampusWeather.EXAM_CRUNCH_NIGHT -> listOf(Color(0xFF05131E), Color(0xFF09252E), Color(0xFF0B3626))
    }

    Box(
        modifier = modifier
            .fillMaxWidth()
            .height(198.dp)
            .clip(RoundedCornerShape(24.dp))
            .background(Brush.linearGradient(colors = skyColors))
            .testTag("living_campus_hero_card")
    ) {
        // Animated Campus Backdrop & Weather Layer
        Canvas(modifier = Modifier.fillMaxSize()) {
            val w = size.width
            val h = size.height

            // Glowing Nsukka Sun / Moon
            val orbColor = if (weather == CampusWeather.EXAM_CRUNCH_NIGHT) CloutCyan else LionGoldBright
            drawCircle(
                brush = Brush.radialGradient(
                    colors = listOf(orbColor.copy(alpha = 0.42f), Color.Transparent),
                    center = Offset(w * 0.80f, h * 0.26f),
                    radius = h * 0.58f
                ),
                center = Offset(w * 0.80f, h * 0.26f),
                radius = h * 0.58f
            )
            drawCircle(
                color = orbColor.copy(alpha = 0.9f),
                radius = h * 0.13f,
                center = Offset(w * 0.80f, h * 0.26f)
            )

            // Rolling Nsukka Vet Mountain silhouette
            val hills = Path().apply {
                moveTo(0f, h * 0.80f)
                quadraticTo(w * 0.25f, h * 0.56f, w * 0.52f, h * 0.74f)
                quadraticTo(w * 0.78f, h * 0.54f, w, h * 0.70f)
                lineTo(w, h)
                lineTo(0f, h)
                close()
            }
            drawPath(hills, color = UnnEmerald.copy(alpha = 0.55f))

            // Animated Weather Particles
            when (weather) {
                CampusWeather.NSUKKA_STORM -> {
                    for (i in 0..18) {
                        val px = ((i * 0.06f + weatherPhase * 0.35f) % 1f) * w
                        val py = ((i * 0.17f + weatherPhase * 1.4f) % 1f) * h
                        drawLine(
                            color = CloutCyan.copy(alpha = 0.48f),
                            start = Offset(px, py),
                            end = Offset(px - 8f, py + 18f),
                            strokeWidth = 2.5f,
                            cap = StrokeCap.Round
                        )
                    }
                }
                CampusWeather.CARNIVAL_VIBE -> {
                    val colors = listOf(LionGoldBright, UnnMintAccent, CloutCyan, SanityViolet, NsukkaClayRed)
                    for (i in 0..16) {
                        val px = ((i * 0.07f + sin(weatherPhase * 6.28f + i) * 0.03f) % 1f).let { if (it < 0) it + 1f else it } * w
                        val py = ((i * 0.13f + weatherPhase) % 1f) * h
                        drawCircle(
                            color = colors[i % colors.size].copy(alpha = 0.7f),
                            radius = 4.5f,
                            center = Offset(px, py)
                        )
                    }
                }
                CampusWeather.EXAM_CRUNCH_NIGHT -> {
                    for (i in 0..14) {
                        val px = ((i * 0.073f) % 0.95f) * w
                        val py = ((i * 0.11f) % 0.55f) * h
                        val alpha = 0.35f + 0.55f * abs(sin((weatherPhase * 6.28f) + i))
                        drawCircle(Color.White.copy(alpha = alpha), radius = 2.8f, center = Offset(px, py))
                    }
                }
                CampusWeather.ELECTION_FEVER -> {
                    val pulseR = (weatherPhase * h * 0.55f)
                    drawCircle(
                        color = LionGold.copy(alpha = (1f - weatherPhase) * 0.45f),
                        radius = pulseR,
                        center = Offset(w * 0.80f, h * 0.26f),
                        style = Stroke(width = 3f)
                    )
                }
                CampusWeather.HARMATTAN_GOLD -> {
                    for (i in 0..12) {
                        val px = ((i * 0.09f + weatherPhase * 0.4f) % 1f) * w
                        val py = ((i * 0.19f) % 0.85f) * h
                        drawCircle(
                            color = LionGoldBright.copy(alpha = 0.32f),
                            radius = 3.5f,
                            center = Offset(px, py)
                        )
                    }
                }
            }

            // Terracotta Nsukka Earth Stripe
            drawRect(
                color = NsukkaClayRed.copy(alpha = 0.45f),
                topLeft = Offset(0f, h * 0.92f),
                size = Size(w, h * 0.08f)
            )
        }

        // Foreground Content: Left Info + Right Living Student Avatar
        Row(
            modifier = Modifier
                .fillMaxSize()
                .padding(16.dp),
            horizontalArrangement = Arrangement.SpaceBetween,
            verticalAlignment = Alignment.CenterVertically
        ) {
            Column(
                modifier = Modifier.weight(1f),
                verticalArrangement = Arrangement.SpaceBetween
            ) {
                // Weather & Streak Pills
                Row(
                    horizontalArrangement = Arrangement.spacedBy(6.dp),
                    verticalAlignment = Alignment.CenterVertically
                ) {
                    Surface(
                        color = UnnDeepGreen.copy(alpha = 0.85f),
                        shape = RoundedCornerShape(50),
                        border = BorderStroke(1.dp, LionGold.copy(alpha = 0.7f))
                    ) {
                        Text(
                            text = "${weather.emoji} ${weather.bonusTag}",
                            style = MaterialTheme.typography.labelMedium,
                            color = LionGoldBright,
                            fontWeight = FontWeight.Bold,
                            modifier = Modifier.padding(horizontal = 10.dp, vertical = 3.dp)
                        )
                    }
                    if (swipeStreak > 0) {
                        Surface(
                            color = NsukkaClayRed,
                            shape = RoundedCornerShape(50)
                        ) {
                            Text(
                                text = "🔥 ${swipeStreak}x",
                                style = MaterialTheme.typography.labelMedium,
                                color = Color.White,
                                fontWeight = FontWeight.Bold,
                                modifier = Modifier.padding(horizontal = 8.dp, vertical = 3.dp)
                            )
                        }
                    }
                }

                Spacer(modifier = Modifier.height(8.dp))

                Text(
                    text = "CGPA: ${String.format("%.2f", career.cgpa)} / 5.00",
                    style = MaterialTheme.typography.headlineLarge,
                    color = Color.White,
                    fontWeight = FontWeight.ExtraBold
                )
                Text(
                    text = "${career.socialTier} • Cred ${career.streetCred}/100",
                    style = MaterialTheme.typography.bodyMedium,
                    color = LionGoldBright,
                    fontWeight = FontWeight.SemiBold,
                    maxLines = 1,
                    overflow = TextOverflow.Ellipsis
                )
                Text(
                    text = "Clique: $activeClique • ${weather.title}",
                    style = MaterialTheme.typography.labelMedium,
                    color = Color(0xFFD8F3DC),
                    maxLines = 2,
                    overflow = TextOverflow.Ellipsis
                )
            }

            Spacer(modifier = Modifier.width(12.dp))

            // Animated Living Student Lion Avatar
            LivingStudentLionAvatar(
                energy = career.energy,
                sanity = career.sanity,
                hasVarsityJacket = hasVarsityJacket,
                hasSenatorCap = hasSenatorCap,
                hasSpeaker = hasSpeaker,
                bobOffset = avatarBob
            )
        }
    }
}

@Composable
private fun LivingStudentLionAvatar(
    energy: Long,
    sanity: Long,
    hasVarsityJacket: Boolean,
    hasSenatorCap: Boolean,
    hasSpeaker: Boolean,
    bobOffset: Float
) {
    val moodLabel = when {
        energy < 25L -> "Sleepy 😴"
        sanity < 30L -> "Stressed 😵‍💫"
        sanity >= 75L && energy >= 65L -> "Hyped 🔥"
        else -> "Locked In 🦁"
    }
    Column(
        horizontalAlignment = Alignment.CenterHorizontally,
        modifier = Modifier.graphicsLayer { translationY = bobOffset }
    ) {
        Box(
            modifier = Modifier
                .size(92.dp)
                .clip(CircleShape)
                .background(UnnDeepGreen.copy(alpha = 0.72f))
                .padding(4.dp),
            contentAlignment = Alignment.Center
        ) {
            Canvas(modifier = Modifier.fillMaxSize()) {
                val w = size.width
                val h = size.height
                val cx = w * 0.5f

                // Outer golden halo ring
                drawCircle(
                    color = LionGold.copy(alpha = 0.75f),
                    radius = w * 0.48f,
                    center = Offset(cx, h * 0.5f),
                    style = Stroke(width = 4f)
                )

                // Shoulders / Outfit (Varsity Jacket vs UNN Emerald Polo)
                val jacketColor = if (hasVarsityJacket) LionGold else UnnEmerald
                drawRoundRect(
                    color = jacketColor,
                    topLeft = Offset(w * 0.20f, h * 0.68f),
                    size = Size(w * 0.60f, h * 0.30f),
                    cornerRadius = CornerRadius(24f, 24f)
                )
                if (hasVarsityJacket) {
                    // Varsity collar stripe
                    drawLine(
                        color = UnnDeepGreen,
                        start = Offset(cx, h * 0.68f),
                        end = Offset(cx, h * 0.95f),
                        strokeWidth = 6f
                    )
                }

                // Lion Mane / Afro Crown
                drawCircle(
                    color = Color(0xFF4A2511),
                    radius = w * 0.27f,
                    center = Offset(cx, h * 0.44f)
                )

                // Face
                drawCircle(
                    color = Color(0xFF8D5524),
                    radius = w * 0.21f,
                    center = Offset(cx, h * 0.47f)
                )

                // Eyes (Sunglasses when hyped or high cred!)
                if (sanity >= 75L && energy >= 65L) {
                    drawRoundRect(
                        color = Color(0xFF111827),
                        topLeft = Offset(cx - w * 0.16f, h * 0.40f),
                        size = Size(w * 0.14f, h * 0.09f),
                        cornerRadius = CornerRadius(6f, 6f)
                    )
                    drawRoundRect(
                        color = Color(0xFF111827),
                        topLeft = Offset(cx + w * 0.02f, h * 0.40f),
                        size = Size(w * 0.14f, h * 0.09f),
                        cornerRadius = CornerRadius(6f, 6f)
                    )
                    drawLine(
                        color = LionGoldBright,
                        start = Offset(cx - w * 0.02f, h * 0.43f),
                        end = Offset(cx + w * 0.02f, h * 0.43f),
                        strokeWidth = 3f
                    )
                } else {
                    val eyeR = if (energy < 25L) 3f else 4.5f
                    drawCircle(Color.White, radius = eyeR + 1.5f, center = Offset(cx - w * 0.08f, h * 0.44f))
                    drawCircle(Color.White, radius = eyeR + 1.5f, center = Offset(cx + w * 0.08f, h * 0.44f))
                    drawCircle(Color.Black, radius = eyeR, center = Offset(cx - w * 0.08f, h * 0.44f))
                    drawCircle(Color.Black, radius = eyeR, center = Offset(cx + w * 0.08f, h * 0.44f))
                }

                // Mouth expression based on Sanity/Energy
                val mouthPath = Path().apply {
                    if (sanity < 30L) {
                        moveTo(cx - w * 0.07f, h * 0.58f)
                        quadraticTo(cx, h * 0.53f, cx + w * 0.07f, h * 0.58f)
                    } else {
                        moveTo(cx - w * 0.08f, h * 0.54f)
                        quadraticTo(cx, h * 0.62f, cx + w * 0.08f, h * 0.54f)
                    }
                }
                drawPath(mouthPath, color = Color.White, style = Stroke(width = 3.5f, cap = StrokeCap.Round))

                // Aluta Senator Cap if owned or holding SUG office
                if (hasSenatorCap) {
                    drawRoundRect(
                        color = AlertCrimson,
                        topLeft = Offset(cx - w * 0.20f, h * 0.17f),
                        size = Size(w * 0.40f, h * 0.14f),
                        cornerRadius = CornerRadius(12f, 12f)
                    )
                    drawLine(
                        color = LionGoldBright,
                        start = Offset(cx - w * 0.18f, h * 0.28f),
                        end = Offset(cx + w * 0.18f, h * 0.28f),
                        strokeWidth = 4f
                    )
                }

                // Floating Speaker Badge if owned
                if (hasSpeaker) {
                    drawCircle(
                        color = CloutCyan,
                        radius = w * 0.09f,
                        center = Offset(w * 0.84f, h * 0.78f)
                    )
                    drawCircle(
                        color = UnnDeepGreen,
                        radius = w * 0.045f,
                        center = Offset(w * 0.84f, h * 0.78f)
                    )
                }
            }
        }
        Spacer(modifier = Modifier.height(4.dp))
        Surface(
            color = UnnDeepGreen.copy(alpha = 0.88f),
            shape = RoundedCornerShape(50),
            border = BorderStroke(1.dp, UnnMintAccent.copy(alpha = 0.6f))
        ) {
            Text(
                text = moodLabel,
                style = MaterialTheme.typography.labelMedium,
                color = Color.White,
                fontSize = 10.sp,
                modifier = Modifier.padding(horizontal = 8.dp, vertical = 2.dp)
            )
        }
    }
}

/**
 * Live Breaking Lion Gist Ticker rotating dynamic campus headlines.
 */
@Composable
fun BreakingLionGistTicker(
    headlines: List<String>,
    modifier: Modifier = Modifier
) {
    if (headlines.isEmpty()) return
    var currentIndex by remember(headlines) { mutableIntStateOf(0) }

    LaunchedEffect(headlines) {
        while (true) {
            delay(4200L)
            currentIndex = (currentIndex + 1) % headlines.size
        }
    }

    Surface(
        modifier = modifier
            .fillMaxWidth()
            .clickable { currentIndex = (currentIndex + 1) % headlines.size }
            .testTag("breaking_gist_ticker"),
        color = UnnDeepGreen,
        shape = RoundedCornerShape(14.dp),
        border = BorderStroke(1.dp, LionGold.copy(alpha = 0.45f))
    ) {
        Row(
            modifier = Modifier.padding(horizontal = 12.dp, vertical = 9.dp),
            verticalAlignment = Alignment.CenterVertically
        ) {
            AnimatedContent(
                targetState = headlines[currentIndex % headlines.size],
                transitionSpec = {
                    (fadeIn(tween(300)) + slideInVertically { it / 2 }) togetherWith fadeOut(tween(220))
                },
                label = "gist_ticker_anim",
                modifier = Modifier.weight(1f)
            ) { text ->
                Text(
                    text = text,
                    style = MaterialTheme.typography.labelMedium,
                    color = LionGoldBright,
                    maxLines = 2,
                    overflow = TextOverflow.Ellipsis
                )
            }
        }
    }
}

/**
 * Juicy Floating Stat Delta Celebration Bar showing animated reward chips.
 */
@OptIn(ExperimentalLayoutApi::class)
@Composable
fun StatCelebrationOverlayBar(
    celebration: StatCelebrationBanner?,
    onDismiss: () -> Unit,
    modifier: Modifier = Modifier
) {
    AnimatedVisibility(
        visible = celebration != null,
        enter = fadeIn(tween(220)) + scaleIn(initialScale = 0.92f),
        exit = fadeOut(tween(200)),
        modifier = modifier
    ) {
        if (celebration != null) {
            Surface(
                color = Color(0xFF0E3F29),
                shape = RoundedCornerShape(16.dp),
                border = BorderStroke(1.5.dp, LionGoldBright),
                modifier = Modifier
                    .fillMaxWidth()
                    .clickable { onDismiss() }
                    .testTag("stat_celebration_overlay")
            ) {
                Column(
                    modifier = Modifier.padding(horizontal = 14.dp, vertical = 10.dp),
                    verticalArrangement = Arrangement.spacedBy(6.dp)
                ) {
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.SpaceBetween,
                        verticalAlignment = Alignment.CenterVertically
                    ) {
                        Row(verticalAlignment = Alignment.CenterVertically, modifier = Modifier.weight(1f)) {
                            Icon(
                                imageVector = Icons.Default.AutoAwesome,
                                contentDescription = null,
                                tint = LionGoldBright,
                                modifier = Modifier.size(18.dp)
                            )
                            Spacer(modifier = Modifier.width(6.dp))
                            Text(
                                text = celebration.headline,
                                style = MaterialTheme.typography.labelLarge,
                                color = Color.White,
                                fontWeight = FontWeight.Bold,
                                maxLines = 2,
                                overflow = TextOverflow.Ellipsis
                            )
                        }
                        if (celebration.streakCount >= 2) {
                            Surface(
                                color = NsukkaClayRed,
                                shape = RoundedCornerShape(50)
                            ) {
                                Text(
                                    text = "🔥 ${celebration.streakCount}x",
                                    style = MaterialTheme.typography.labelMedium,
                                    color = Color.White,
                                    fontWeight = FontWeight.Bold,
                                    modifier = Modifier.padding(horizontal = 8.dp, vertical = 2.dp)
                                )
                            }
                        }
                    }

                    if (celebration.chips.isNotEmpty()) {
                        FlowRow(
                            horizontalArrangement = Arrangement.spacedBy(6.dp),
                            verticalArrangement = Arrangement.spacedBy(6.dp)
                        ) {
                            celebration.chips.forEach { chip ->
                                Surface(
                                    color = if (chip.isPositive) UnnMintAccent.copy(alpha = 0.22f)
                                    else AlertCrimson.copy(alpha = 0.22f),
                                    shape = RoundedCornerShape(8.dp),
                                    border = BorderStroke(
                                        1.dp,
                                        if (chip.isPositive) UnnMintAccent else AlertCrimson
                                    )
                                ) {
                                    Text(
                                        text = chip.label,
                                        style = MaterialTheme.typography.labelMedium,
                                        color = if (chip.isPositive) UnnMintAccent else Color(0xFFFFB4B4),
                                        fontWeight = FontWeight.Bold,
                                        modifier = Modifier.padding(horizontal = 8.dp, vertical = 3.dp)
                                    )
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}

/**
 * Interactive 2x2 Playable Campus Arcade Launcher + Odim Lucky Spin Wheel CTA.
 */
@Composable
fun CampusArcadeLauncherCard(
    enabled: Boolean,
    spinsRemainingThisWeek: Int,
    onLaunchMiniGame: (CampusMiniGameType) -> Unit,
    onOpenLuckyWheel: () -> Unit,
    modifier: Modifier = Modifier
) {
    Card(
        modifier = modifier
            .fillMaxWidth()
            .testTag("campus_arcade_launcher_card"),
        shape = RoundedCornerShape(22.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant),
        border = BorderStroke(1.5.dp, LionGold)
    ) {
        Column(
            modifier = Modifier.padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(12.dp)
        ) {
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.SpaceBetween,
                verticalAlignment = Alignment.CenterVertically
            ) {
                Row(verticalAlignment = Alignment.CenterVertically) {
                    Icon(
                        imageVector = Icons.Default.SportsEsports,
                        contentDescription = null,
                        tint = LionGoldBright,
                        modifier = Modifier.size(22.dp)
                    )
                    Spacer(modifier = Modifier.width(8.dp))
                    Column {
                        Text(
                            text = "PLAYABLE CAMPUS ARCADE",
                            style = MaterialTheme.typography.labelMedium,
                            color = LionGoldBright,
                            fontWeight = FontWeight.ExtraBold
                        )
                        Text(
                            text = "Real skill mini-games -> Big Sim Rewards!",
                            style = MaterialTheme.typography.bodyMedium,
                            color = MaterialTheme.colorScheme.onSurfaceVariant
                        )
                    }
                }
            }

            // 2x2 Grid of Playable Mini-Games
            val games = CampusMiniGameType.entries
            Column(verticalArrangement = Arrangement.spacedBy(10.dp)) {
                games.chunked(2).forEach { pair ->
                    Row(
                        modifier = Modifier.fillMaxWidth(),
                        horizontalArrangement = Arrangement.spacedBy(10.dp)
                    ) {
                        pair.forEach { game ->
                            val accent = when (game) {
                                CampusMiniGameType.CBT_BLITZ -> CloutCyan
                                CampusMiniGameType.OKPA_RUSH -> LionGold
                                CampusMiniGameType.AFROBEATS_DROP -> SanityViolet
                                CampusMiniGameType.SHUTTLE_DASH -> UnnMintAccent
                            }
                            Surface(
                                modifier = Modifier
                                    .weight(1f)
                                    .clickable(enabled = enabled) { onLaunchMiniGame(game) }
                                    .testTag("launch_minigame_${game.id}"),
                                shape = RoundedCornerShape(16.dp),
                                color = UnnDeepGreen,
                                border = BorderStroke(1.2.dp, accent.copy(alpha = 0.75f))
                            ) {
                                Column(
                                    modifier = Modifier.padding(12.dp),
                                    verticalArrangement = Arrangement.spacedBy(6.dp)
                                ) {
                                    Row(
                                        modifier = Modifier.fillMaxWidth(),
                                        horizontalArrangement = Arrangement.SpaceBetween,
                                        verticalAlignment = Alignment.CenterVertically
                                    ) {
                                        Text(text = game.emoji, fontSize = 24.sp)
                                        Surface(
                                            color = accent.copy(alpha = 0.22f),
                                            shape = RoundedCornerShape(50)
                                        ) {
                                            Row(
                                                modifier = Modifier.padding(horizontal = 7.dp, vertical = 2.dp),
                                                verticalAlignment = Alignment.CenterVertically
                                            ) {
                                                Icon(
                                                    imageVector = Icons.Default.PlayArrow,
                                                    contentDescription = null,
                                                    tint = accent,
                                                    modifier = Modifier.size(13.dp)
                                                )
                                                Text(
                                                    text = "PLAY",
                                                    style = MaterialTheme.typography.labelMedium,
                                                    color = accent,
                                                    fontWeight = FontWeight.ExtraBold,
                                                    fontSize = 10.sp
                                                )
                                            }
                                        }
                                    }
                                    Text(
                                        text = game.title,
                                        style = MaterialTheme.typography.titleMedium,
                                        color = Color.White,
                                        fontWeight = FontWeight.Bold,
                                        maxLines = 1,
                                        overflow = TextOverflow.Ellipsis
                                    )
                                    Text(
                                        text = game.rewardSummary,
                                        style = MaterialTheme.typography.labelMedium,
                                        color = accent,
                                        maxLines = 2,
                                        overflow = TextOverflow.Ellipsis
                                    )
                                }
                            }
                        }
                    }
                }
            }

            // Odim Lucky Hustle Spin Wheel Button
            Button(
                onClick = onOpenLuckyWheel,
                enabled = enabled,
                modifier = Modifier
                    .fillMaxWidth()
                    .height(48.dp)
                    .testTag("open_lucky_wheel_button"),
                shape = RoundedCornerShape(14.dp),
                colors = ButtonDefaults.buttonColors(
                    containerColor = LionGold,
                    contentColor = UnnDeepGreen
                )
            ) {
                Icon(Icons.Default.Casino, contentDescription = null)
                Spacer(modifier = Modifier.width(8.dp))
                Text(
                    text = if (spinsRemainingThisWeek > 0) {
                        "Spin Odim Lucky Wheel ($spinsRemainingThisWeek Free Spin Left!)"
                    } else {
                        "Spin Odim Lucky Wheel (₦1,000 Extra Spin)"
                    },
                    style = MaterialTheme.typography.titleMedium,
                    fontWeight = FontWeight.ExtraBold
                )
            }
        }
    }
}

/**
 * Reigns / Tinder-style physically draggable Campus Pulse Dilemma Deck!
 * Drag card Left or Right to decide — or tap either button below.
 */
@Composable
fun CampusPulseSwipeDeckCard(
    card: CampusSwipeCard,
    swipeStreak: Int,
    enabled: Boolean,
    onChooseLeft: (CampusSwipeCard) -> Unit,
    onChooseRight: (CampusSwipeCard) -> Unit,
    modifier: Modifier = Modifier
) {
    var dragOffsetX by remember(card.id) { mutableFloatStateOf(0f) }
    val animatedOffsetX by animateFloatAsState(
        targetValue = dragOffsetX,
        animationSpec = spring(dampingRatio = Spring.DampingRatioMediumBouncy),
        label = "swipe_offset"
    )
    val swipeThreshold = 150f

    Card(
        modifier = modifier
            .fillMaxWidth()
            .testTag("campus_pulse_swipe_deck"),
        shape = RoundedCornerShape(22.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant),
        border = BorderStroke(1.5.dp, CloutCyan.copy(alpha = 0.75f))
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
                    Icon(
                        imageVector = Icons.Default.LocalFireDepartment,
                        contentDescription = null,
                        tint = CloutCyan,
                        modifier = Modifier.size(20.dp)
                    )
                    Spacer(modifier = Modifier.width(6.dp))
                    Text(
                        text = "CAMPUS PULSE • SWIPE DECK",
                        style = MaterialTheme.typography.labelMedium,
                        color = CloutCyan,
                        fontWeight = FontWeight.ExtraBold
                    )
                }
                Surface(
                    color = UnnDeepGreen,
                    shape = RoundedCornerShape(50),
                    border = BorderStroke(1.dp, LionGold.copy(alpha = 0.6f))
                ) {
                    Text(
                        text = if (swipeStreak > 0) "🔥 Streak ${swipeStreak}x" else "Swipe ◀ or ▶",
                        style = MaterialTheme.typography.labelMedium,
                        color = LionGoldBright,
                        modifier = Modifier.padding(horizontal = 10.dp, vertical = 3.dp)
                    )
                }
            }

            // Physically Draggable Decision Card
            Box(
                modifier = Modifier
                    .fillMaxWidth()
                    .graphicsLayer {
                        translationX = animatedOffsetX
                        rotationZ = (animatedOffsetX / 28f).coerceIn(-12f, 12f)
                    }
                    .pointerInput(card.id, enabled) {
                        if (!enabled) return@pointerInput
                        detectHorizontalDragGestures(
                            onDragEnd = {
                                when {
                                    dragOffsetX <= -swipeThreshold -> {
                                        dragOffsetX = 0f
                                        onChooseLeft(card)
                                    }
                                    dragOffsetX >= swipeThreshold -> {
                                        dragOffsetX = 0f
                                        onChooseRight(card)
                                    }
                                    else -> dragOffsetX = 0f
                                }
                            },
                            onDragCancel = { dragOffsetX = 0f },
                            onHorizontalDrag = { _, dragAmount ->
                                dragOffsetX = (dragOffsetX + dragAmount).coerceIn(-260f, 260f)
                            }
                        )
                    }
            ) {
                val borderGlow = when {
                    animatedOffsetX < -45f -> SanityViolet
                    animatedOffsetX > 45f -> UnnMintAccent
                    else -> LionGold.copy(alpha = 0.55f)
                }

                Surface(
                    modifier = Modifier.fillMaxWidth(),
                    shape = RoundedCornerShape(18.dp),
                    color = UnnDeepGreen,
                    border = BorderStroke(2.dp, borderGlow)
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
                                Text(text = card.characterEmoji, fontSize = 26.sp)
                                Spacer(modifier = Modifier.width(8.dp))
                                Column {
                                    Text(
                                        text = card.characterName,
                                        style = MaterialTheme.typography.titleMedium,
                                        color = Color.White,
                                        fontWeight = FontWeight.Bold
                                    )
                                    Text(
                                        text = "📍 ${card.location} • ${card.category}",
                                        style = MaterialTheme.typography.labelMedium,
                                        color = UnnMintAccent
                                    )
                                }
                            }

                            // Dynamic Stamp Preview when dragging
                            if (abs(animatedOffsetX) > 35f) {
                                val isRight = animatedOffsetX > 0f
                                Surface(
                                    color = if (isRight) UnnMintAccent else SanityViolet,
                                    shape = RoundedCornerShape(8.dp)
                                ) {
                                    Text(
                                        text = if (isRight) card.rightChoice.stampText else card.leftChoice.stampText,
                                        style = MaterialTheme.typography.labelMedium,
                                        color = UnnDeepGreen,
                                        fontWeight = FontWeight.ExtraBold,
                                        modifier = Modifier.padding(horizontal = 8.dp, vertical = 4.dp)
                                    )
                                }
                            }
                        }

                        Text(
                            text = card.prompt,
                            style = MaterialTheme.typography.bodyLarge,
                            color = Color(0xFFF3F8F5)
                        )
                    }
                }
            }

            // Accessible Quick-Tap Left / Right Choice Buttons
            Row(
                modifier = Modifier.fillMaxWidth(),
                horizontalArrangement = Arrangement.spacedBy(10.dp)
            ) {
                OutlinedButton(
                    onClick = { onChooseLeft(card) },
                    enabled = enabled,
                    modifier = Modifier
                        .weight(1f)
                        .testTag("swipe_left_button"),
                    shape = RoundedCornerShape(12.dp),
                    border = BorderStroke(1.2.dp, SanityViolet),
                    contentPadding = PaddingValues(horizontal = 10.dp, vertical = 10.dp)
                ) {
                    Icon(
                        imageVector = Icons.AutoMirrored.Filled.ArrowBack,
                        contentDescription = null,
                        tint = SanityViolet,
                        modifier = Modifier.size(16.dp)
                    )
                    Spacer(modifier = Modifier.width(4.dp))
                    Text(
                        text = card.leftChoice.actionLabel,
                        style = MaterialTheme.typography.labelLarge,
                        color = Color.White,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                }

                Button(
                    onClick = { onChooseRight(card) },
                    enabled = enabled,
                    modifier = Modifier
                        .weight(1f)
                        .testTag("swipe_right_button"),
                    shape = RoundedCornerShape(12.dp),
                    colors = ButtonDefaults.buttonColors(
                        containerColor = UnnMintAccent,
                        contentColor = UnnDeepGreen
                    ),
                    contentPadding = PaddingValues(horizontal = 10.dp, vertical = 10.dp)
                ) {
                    Text(
                        text = card.rightChoice.actionLabel,
                        style = MaterialTheme.typography.labelLarge,
                        fontWeight = FontWeight.Bold,
                        maxLines = 1,
                        overflow = TextOverflow.Ellipsis
                    )
                    Spacer(modifier = Modifier.width(4.dp))
                    Icon(
                        imageVector = Icons.AutoMirrored.Filled.ArrowForward,
                        contentDescription = null,
                        modifier = Modifier.size(16.dp)
                    )
                }
            }
        }
    }
}

/**
 * Weekly Lion Bucket-List Missions Card with progress bars & claimable Naira/Clout rewards.
 */
@Composable
fun WeeklyLionMissionsCard(
    missions: List<MissionProgressSnapshot>,
    enabled: Boolean,
    onClaimMission: (MissionProgressSnapshot) -> Unit,
    modifier: Modifier = Modifier
) {
    Card(
        modifier = modifier
            .fillMaxWidth()
            .testTag("weekly_missions_card"),
        shape = RoundedCornerShape(20.dp),
        colors = CardDefaults.cardColors(containerColor = MaterialTheme.colorScheme.surfaceVariant),
        border = BorderStroke(1.2.dp, UnnMintAccent.copy(alpha = 0.65f))
    ) {
        Column(
            modifier = Modifier.padding(16.dp),
            verticalArrangement = Arrangement.spacedBy(10.dp)
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                Icon(Icons.Default.EmojiEvents, contentDescription = null, tint = LionGold)
                Spacer(modifier = Modifier.width(8.dp))
                Text(
                    text = "LION BUCKET LIST MISSIONS",
                    style = MaterialTheme.typography.labelMedium,
                    color = LionGoldBright,
                    fontWeight = FontWeight.ExtraBold
                )
            }

            missions.forEach { snap ->
                Surface(
                    color = UnnDeepGreen,
                    shape = RoundedCornerShape(14.dp),
                    border = BorderStroke(
                        width = if (snap.canClaim) 1.5.dp else 1.dp,
                        color = if (snap.canClaim) LionGoldBright else Color.White.copy(alpha = 0.12f)
                    ),
                    modifier = Modifier.fillMaxWidth()
                ) {
                    Column(
                        modifier = Modifier.padding(12.dp),
                        verticalArrangement = Arrangement.spacedBy(6.dp)
                    ) {
                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Row(
                                verticalAlignment = Alignment.CenterVertically,
                                modifier = Modifier.weight(1f)
                            ) {
                                Text(text = snap.mission.emoji, fontSize = 20.sp)
                                Spacer(modifier = Modifier.width(8.dp))
                                Column {
                                    Text(
                                        text = snap.mission.title,
                                        style = MaterialTheme.typography.titleMedium,
                                        color = Color.White
                                    )
                                    Text(
                                        text = snap.mission.subtitle,
                                        style = MaterialTheme.typography.labelMedium,
                                        color = MaterialTheme.colorScheme.onSurfaceVariant
                                    )
                                }
                            }
                            Text(
                                text = "${snap.currentCount.coerceAtMost(snap.mission.targetCount)}/${snap.mission.targetCount}",
                                style = MaterialTheme.typography.labelLarge,
                                color = if (snap.isComplete) UnnMintAccent else LionGoldBright,
                                fontWeight = FontWeight.Bold
                            )
                        }

                        LinearProgressIndicator(
                            progress = { snap.progressFraction },
                            modifier = Modifier
                                .fillMaxWidth()
                                .height(6.dp)
                                .clip(RoundedCornerShape(4.dp)),
                            color = if (snap.isComplete) UnnMintAccent else LionGold,
                            trackColor = Color.White.copy(alpha = 0.12f),
                            strokeCap = StrokeCap.Round
                        )

                        Row(
                            modifier = Modifier.fillMaxWidth(),
                            horizontalArrangement = Arrangement.SpaceBetween,
                            verticalAlignment = Alignment.CenterVertically
                        ) {
                            Text(
                                text = "Reward: +₦${snap.mission.rewardNaira} • +${snap.mission.rewardCred} Cred",
                                style = MaterialTheme.typography.labelMedium,
                                color = LionGold
                            )
                            when {
                                snap.isClaimed -> {
                                    Row(verticalAlignment = Alignment.CenterVertically) {
                                        Icon(
                                            imageVector = Icons.Default.CheckCircle,
                                            contentDescription = null,
                                            tint = UnnMintAccent,
                                            modifier = Modifier.size(16.dp)
                                        )
                                        Spacer(modifier = Modifier.width(4.dp))
                                        Text(
                                            text = "Claimed",
                                            style = MaterialTheme.typography.labelMedium,
                                            color = UnnMintAccent,
                                            fontWeight = FontWeight.Bold
                                        )
                                    }
                                }
                                snap.canClaim -> {
                                    Button(
                                        onClick = { onClaimMission(snap) },
                                        enabled = enabled,
                                        modifier = Modifier.testTag("claim_mission_${snap.mission.id}"),
                                        shape = RoundedCornerShape(10.dp),
                                        contentPadding = PaddingValues(horizontal = 12.dp, vertical = 4.dp),
                                        colors = ButtonDefaults.buttonColors(
                                            containerColor = LionGold,
                                            contentColor = UnnDeepGreen
                                        )
                                    ) {
                                        Text("CLAIM!", fontWeight = FontWeight.ExtraBold)
                                    }
                                }
                                else -> {
                                    Text(
                                        text = "In Progress",
                                        style = MaterialTheme.typography.labelMedium,
                                        color = MaterialTheme.colorScheme.onSurfaceVariant
                                    )
                                }
                            }
                        }
                    }
                }
            }
        }
    }
}

/**
 * Animated Canvas Odim Lucky Hustle Spin Wheel Modal.
 */
@Composable
fun OdimLuckyWheelDialog(
    isFreeSpin: Boolean,
    onDismiss: () -> Unit,
    onSpinCompleted: (LuckyWheelSegment, Boolean) -> Unit
) {
    val segments = LionDenFunEngine.luckyWheelSegments
    val scope = rememberCoroutineScope()
    val rotationAnim = remember { Animatable(0f) }
    var isSpinning by remember { mutableStateOf(false) }
    var landedSegment by remember { mutableStateOf<LuckyWheelSegment?>(null) }

    val sliceColors = remember {
        listOf(
            UnnEmerald,
            LionAmber,
            Color(0xFF1D4E89),
            NsukkaClayRed,
            Color(0xFF6D28D9),
            Color(0xFF0F766E),
            Color(0xFFB45309),
            UnnForestGreen
        )
    }

    AlertDialog(
        onDismissRequest = { if (!isSpinning) onDismiss() },
        containerColor = MaterialTheme.colorScheme.surface,
        title = {
            Column(horizontalAlignment = Alignment.CenterHorizontally, modifier = Modifier.fillMaxWidth()) {
                Text(
                    text = "ODIM LUCKY HUSTLE WHEEL",
                    style = MaterialTheme.typography.titleLarge,
                    color = LionGoldBright,
                    fontWeight = FontWeight.ExtraBold
                )
                Text(
                    text = if (isFreeSpin) "1 Free Weekly Spin — Test Your Campus Luck!" else "Extra Spin: ₦1,000 Stake",
                    style = MaterialTheme.typography.labelMedium,
                    color = UnnMintAccent
                )
            }
        },
        text = {
            Column(
                modifier = Modifier.fillMaxWidth(),
                horizontalAlignment = Alignment.CenterHorizontally,
                verticalArrangement = Arrangement.spacedBy(12.dp)
            ) {
                Box(
                    modifier = Modifier
                        .size(230.dp)
                        .testTag("odim_lucky_wheel_canvas"),
                    contentAlignment = Alignment.Center
                ) {
                    Canvas(modifier = Modifier.fillMaxSize()) {
                        val radius = size.minDimension / 2f - 10f
                        val center = Offset(size.width / 2f, size.height / 2f)
                        val sweep = 360f / segments.size

                        // Outer golden bezel
                        drawCircle(
                            color = LionGold,
                            radius = radius + 6f,
                            center = center
                        )

                        rotate(degrees = rotationAnim.value, pivot = center) {
                            segments.forEachIndexed { idx, _ ->
                                val startAngle = -90f + idx * sweep
                                drawArc(
                                    color = sliceColors[idx % sliceColors.size],
                                    startAngle = startAngle,
                                    sweepAngle = sweep,
                                    useCenter = true,
                                    topLeft = Offset(center.x - radius, center.y - radius),
                                    size = Size(radius * 2f, radius * 2f)
                                )
                                // Divider spoke
                                val rad = Math.toRadians(startAngle.toDouble())
                                drawLine(
                                    color = LionGoldBright.copy(alpha = 0.7f),
                                    start = center,
                                    end = Offset(
                                        center.x + (radius * cos(rad)).toFloat(),
                                        center.y + (radius * sin(rad)).toFloat()
                                    ),
                                    strokeWidth = 2.5f
                                )
                            }
                        }

                        // Center golden hub
                        drawCircle(color = UnnDeepGreen, radius = 26f, center = center)
                        drawCircle(color = LionGoldBright, radius = 18f, center = center)

                        // Top Pointer Triangle
                        val pointer = Path().apply {
                            moveTo(center.x, center.y - radius + 14f)
                            lineTo(center.x - 14f, center.y - radius - 10f)
                            lineTo(center.x + 14f, center.y - radius - 10f)
                            close()
                        }
                        drawPath(pointer, color = AlertCrimson)
                    }
                }

                // Prize Legend Preview or Landed Outcome
                if (landedSegment != null) {
                    val prize = landedSegment!!
                    Surface(
                        color = UnnEmerald,
                        shape = RoundedCornerShape(14.dp),
                        border = BorderStroke(1.5.dp, LionGoldBright),
                        modifier = Modifier.fillMaxWidth()
                    ) {
                        Column(
                            modifier = Modifier.padding(12.dp),
                            horizontalAlignment = Alignment.CenterHorizontally,
                            verticalArrangement = Arrangement.spacedBy(4.dp)
                        ) {
                            Text(
                                text = "${prize.emoji} ${prize.shortLabel}",
                                style = MaterialTheme.typography.titleLarge,
                                color = LionGoldBright,
                                fontWeight = FontWeight.ExtraBold
                            )
                            Text(
                                text = prize.narrative,
                                style = MaterialTheme.typography.bodyMedium,
                                color = Color.White,
                                textAlign = TextAlign.Center
                            )
                        }
                    }
                } else {
                    Text(
                        text = "Prizes: ₦15k Jackpot • Urgent ₦5k • Hot Past Qs • Viral Drip • Aluta Roar • Free Okpa!",
                        style = MaterialTheme.typography.bodyMedium,
                        color = MaterialTheme.colorScheme.onSurfaceVariant,
                        textAlign = TextAlign.Center
                    )
                }
            }
        },
        confirmButton = {
            if (landedSegment == null) {
                Button(
                    onClick = {
                        if (isSpinning) return@Button
                        isSpinning = true
                        val winningIndex = Random.nextInt(segments.size)
                        val sweep = 360f / segments.size
                        // Compute target angle so winningIndex lands at top pointer (-90 deg)
                        val targetOffset = 360f - (winningIndex * sweep + sweep / 2f)
                        val finalRotation = rotationAnim.value + (360f * 5f) + targetOffset
                        scope.launch {
                            rotationAnim.animateTo(
                                targetValue = finalRotation,
                                animationSpec = tween(durationMillis = 2200, easing = FastOutSlowInEasing)
                            )
                            val prize = LionDenFunEngine.resolveWheelIndex(winningIndex)
                            landedSegment = prize
                            isSpinning = false
                        }
                    },
                    enabled = !isSpinning,
                    modifier = Modifier.testTag("spin_lucky_wheel_now_button"),
                    colors = ButtonDefaults.buttonColors(
                        containerColor = LionGold,
                        contentColor = UnnDeepGreen
                    )
                ) {
                    Text(
                        text = if (isSpinning) "Spinning..." else "SPIN WHEEL!",
                        fontWeight = FontWeight.ExtraBold
                    )
                }
            } else {
                Button(
                    onClick = {
                        val won = landedSegment!!
                        onSpinCompleted(won, isFreeSpin)
                    },
                    modifier = Modifier.testTag("claim_lucky_wheel_prize_button"),
                    colors = ButtonDefaults.buttonColors(
                        containerColor = UnnMintAccent,
                        contentColor = UnnDeepGreen
                    )
                ) {
                    Text("Collect Prize!", fontWeight = FontWeight.ExtraBold)
                }
            }
        },
        dismissButton = {
            if (!isSpinning && landedSegment == null) {
                TextButton(onClick = onDismiss) {
                    Text("Close", color = MaterialTheme.colorScheme.onSurfaceVariant)
                }
            }
        }
    )
}
