package com.example.data

import kotlin.math.abs
import kotlin.math.roundToInt
import kotlin.random.Random

/**
 * Dynamic weekly campus climate & vibe that visibly transforms the Den Hub
 * and applies authentic gameplay multipliers.
 */
enum class CampusWeather(
    val title: String,
    val emoji: String,
    val subtitle: String,
    val bonusTag: String,
    val nairaMultiplier: Float = 1f,
    val prepMultiplier: Float = 1f,
    val credMultiplier: Float = 1f,
    val cloutMultiplier: Float = 1f
) {
    HARMATTAN_GOLD(
        title = "Harmattan Golden Haze",
        emoji = "🌅",
        subtitle = "Crisp Nsukka morning breeze over Vet Mountain. Hoodies & hot Okpa season!",
        bonusTag = "1.25x Exam Prep",
        prepMultiplier = 1.25f
    ),
    NSUKKA_STORM(
        title = "Nsukka Torrential Rain",
        emoji = "⛈️",
        subtitle = "Heavy rain drums on hostel roofs. Shuttle fares spike, Night Class gets cozy!",
        bonusTag = "1.3x Hustle Naira",
        nairaMultiplier = 1.30f
    ),
    ELECTION_FEVER(
        title = "SUG Election Fever",
        emoji = "📢",
        subtitle = "Campaign trucks blast Afrobeats from Freedom Square to Bello Hall!",
        bonusTag = "1.4x Political Clout",
        cloutMultiplier = 1.40f
    ),
    CARNIVAL_VIBE(
        title = "Faculty Carnival Glow",
        emoji = "🎉",
        subtitle = "Custom denim, drumlines, and paparazzi everywhere near SUB & Ekpo Ref!",
        bonusTag = "1.35x Street Cred",
        credMultiplier = 1.35f
    ),
    EXAM_CRUNCH_NIGHT(
        title = "Midnight Exam Crunch",
        emoji = "🌙",
        subtitle = "Every floor of Carver Building and JP Clark Library is lit till 4 AM.",
        bonusTag = "1.35x CBT Mastery",
        prepMultiplier = 1.35f
    )
}

/**
 * Floating stat feedback chips shown whenever the player completes a swipe,
 * mini-game, mission, or campus move.
 */
data class StatFeedbackChip(
    val label: String,
    val isPositive: Boolean
)

data class StatCelebrationBanner(
    val id: Long,
    val headline: String,
    val chips: List<StatFeedbackChip>,
    val streakCount: Int = 0
)

/**
 * Reigns/Tinder-style Swipeable Campus Pulse Dilemma Card.
 * Swiping LEFT or RIGHT triggers instant consequences and chains into the next card.
 */
data class SwipeChoiceOutcome(
    val stampText: String,
    val actionLabel: String,
    val resultNarrative: String,
    val nairaDelta: Long = 0L,
    val energyDelta: Int = 0,
    val sanityDelta: Int = 0,
    val prepDelta: Int = 0,
    val credDelta: Int = 0,
    val cloutDelta: Int = 0,
    val badgeAwarded: String? = null
)

data class CampusSwipeCard(
    val id: String,
    val category: String,
    val location: String,
    val characterName: String,
    val characterEmoji: String,
    val prompt: String,
    val leftChoice: SwipeChoiceOutcome,
    val rightChoice: SwipeChoiceOutcome
)

/**
 * Playable Campus Arcade Mini-Game catalogue.
 */
enum class CampusMiniGameType(
    val id: String,
    val title: String,
    val subtitle: String,
    val emoji: String,
    val rewardSummary: String,
    val energyCost: Int
) {
    CBT_BLITZ(
        id = "cbt_blitz",
        title = "CBT Exam Blitz",
        subtitle = "25s rapid-fire GS & UNN quiz with combo streaks!",
        emoji = "🧠",
        rewardSummary = "+Prep, +Mastery, +Scholarship ₦",
        energyCost = 8
    ),
    OKPA_RUSH(
        id = "okpa_rush",
        title = "Okpa & Shawarma Rush",
        subtitle = "Serve hungry SUB queues fast before patience runs out!",
        emoji = "🌯",
        rewardSummary = "+Big Naira (₦), +Street Cred",
        energyCost = 10
    ),
    AFROBEATS_DROP(
        id = "afrobeats_drop",
        title = "Afrobeats Rhythm Drop",
        subtitle = "Tap falling 4-lane Lion FM beats to hype the hostel!",
        emoji = "🎧",
        rewardSummary = "+Sanity, +Street Cred, +Clout",
        energyCost = 6
    ),
    SHUTTLE_DASH(
        id = "shuttle_dash",
        title = "Campus Shuttle Dash",
        subtitle = "Dodge UNN shuttles & porters, grab Golden Okpa & Buckets!",
        emoji = "🚌",
        rewardSummary = "+Energy Boost, +Naira, +Cred",
        energyCost = 5
    )
}

data class MiniGameRewardResult(
    val gameType: CampusMiniGameType,
    val score: Int,
    val maxCombo: Int,
    val rankGrade: String, // S, A, B, C
    val nairaDelta: Long,
    val energyDelta: Int,
    val sanityDelta: Int,
    val prepDelta: Int,
    val credDelta: Int,
    val cloutDelta: Int,
    val courseMasteryBoost: Int,
    val badgeAwarded: String?,
    val summaryText: String
)

/**
 * CBT Exam Blitz Question Model.
 */
data class CbtQuizQuestion(
    val id: String,
    val courseTag: String,
    val question: String,
    val options: List<String>,
    val correctIndex: Int
)

/**
 * Okpa & Shawarma Rush Order Model.
 */
enum class CampusSnackItem(val label: String, val emoji: String, val priceNaira: Long) {
    HOT_OKPA("Hot Okpa", "🫔", 600L),
    SHAWARMA("Shawarma", "🌯", 2200L),
    CHILLED_COKE("Bottle Coke", "🥤", 450L),
    INDOMIE_EGG("Indomie+Egg", "🍜", 1100L),
    COLD_ZOBO("Chilled Zobo", "🍷", 500L),
    SUYA_PACK("Spicy Suya", "🍢", 1500L)
}

data class SnackRushOrder(
    val id: Int,
    val customerName: String,
    val customerEmoji: String,
    val items: List<CampusSnackItem>,
    val maxTimeSec: Float
)

/**
 * Odim Lucky Hustle Spin Wheel Wedge.
 */
data class LuckyWheelSegment(
    val id: String,
    val shortLabel: String,
    val emoji: String,
    val narrative: String,
    val nairaDelta: Long = 0L,
    val energyDelta: Int = 0,
    val sanityDelta: Int = 0,
    val prepDelta: Int = 0,
    val credDelta: Int = 0,
    val cloutDelta: Int = 0,
    val badgeAwarded: String? = null
)

/**
 * Weekly Lion Bucket-List Missions to keep a strong short-term dopamine loop.
 */
data class CampusMission(
    val id: String,
    val title: String,
    val subtitle: String,
    val emoji: String,
    val targetCount: Int,
    val rewardNaira: Long,
    val rewardClout: Int,
    val rewardCred: Int,
    val rewardSanity: Int
)

data class MissionProgressSnapshot(
    val mission: CampusMission,
    val currentCount: Int,
    val isClaimed: Boolean
) {
    val isComplete: Boolean get() = currentCount >= mission.targetCount
    val canClaim: Boolean get() = isComplete && !isClaimed
    val progressFraction: Float get() = (currentCount.toFloat() / mission.targetCount.toFloat()).coerceIn(0f, 1f)
}

/**
 * Local session arcade & mission tracker (rewards persist straight into StudentCareer on Firestore).
 */
data class FunSessionProgress(
    val swipeStreak: Int = 0,
    val swipesCompleted: Int = 0,
    val miniGamesPlayed: Int = 0,
    val okpaOrdersServed: Int = 0,
    val bestCbtScore: Int = 0,
    val bestRhythmScore: Int = 0,
    val bestRunnerScore: Int = 0,
    val wheelSpinsThisWeek: Int = 0,
    val lastWheelWeekKey: String = "",
    val claimedMissionIds: Set<String> = emptySet(),
    val swipedCardIds: Set<String> = emptySet()
)

object LionDenFunEngine {

    fun weatherForCareer(level: Long, semester: Long, week: Long): CampusWeather {
        val entries = CampusWeather.entries
        val idx = ((level / 100L) * 3L + semester * 2L + week).toInt().mod(entries.size)
        return entries[idx]
    }

    fun generateBreakingGistHeadlines(
        career: StudentCareer,
        weather: CampusWeather,
        swipeStreak: Int
    ): List<String> {
        val firstName = career.studentName.substringBefore(" ").ifBlank { "Lion" }
        return buildList {
            add("🔴 LION GIST 91.1: ${weather.emoji} ${weather.title} hits ${career.campus} Campus — ${weather.bonusTag} active!")
            if (career.cgpa >= 4.50) {
                add("🎓 BREAKING: $firstName (${career.department}) spotted on First-Class pace with ${String.format("%.2f", career.cgpa)} CGPA!")
            } else if (career.cgpa < 2.0) {
                add("⚠️ NOTICEBOARD ALERT: Exam Officer looking for $firstName — hit CBT Blitz before finals!")
            } else {
                add("📚 LIBRARY WIRE: 3rd Floor AC seats at Nnamdi Azikiwe Library filling up fast this Week ${career.week}!")
            }
            if (career.naira >= 50000L) {
                add("💸 HILLTOP RUMOUR: $firstName rumored to be funding Shawarma tables at SUB (₦${String.format("%,d", career.naira)})!")
            } else if (career.naira < 4000L) {
                add("🌯 HUSTLE TIP: Sapa alert near ${career.hostel}! Play Okpa & Shawarma Rush for instant Naira!")
            }
            if (career.sugOffice != "None") {
                add("🏛️ FREEDOM SQUARE: ${career.sugOffice} $firstName draws thunderous 'Greatest Lions!' chants!")
            }
            if (swipeStreak >= 3) {
                add("🔥 CAMPUS STREAK: $firstName is on a ${swipeStreak}x Campus Pulse streak — clout rising fast!")
            }
            add("🎵 LION FM 91.1: Hostel DJ battle tonight at ${career.hostel} — Afrobeats Rhythm Drop open!")
        }
    }

    // --- SWIPEABLE CAMPUS PULSE DECK (16 UNIQUE UNN DILEMMAS) ---
    val swipeDeck: List<CampusSwipeCard> = listOf(
        CampusSwipeCard(
            id = "swipe_okpa_last_wrap",
            category = "FOOD DRAMA",
            location = "SUB Okpa Stand",
            characterName = "Mama Nkechi",
            characterEmoji = "🫔",
            prompt = "Only ONE steaming wrap of Nsukka Okpa is left before 8 AM class, and a 400L SUG Senator reaches for it at the exact same second!",
            leftChoice = SwipeChoiceOutcome(
                stampText = "RESPECT SENIOR",
                actionLabel = "Yield the Okpa",
                resultNarrative = "The Senator laughed, patted your shoulder, and shouted you out at Freedom Square!",
                energyDelta = -4,
                sanityDelta = +6,
                credDelta = +6,
                cloutDelta = +10
            ),
            rightChoice = SwipeChoiceOutcome(
                stampText = "CLAIM IT!",
                actionLabel = "Outbid +₦500",
                resultNarrative = "You dropped ₦500 extra with zero hesitation. Warm banana-leaf Okpa fueled your brain all morning!",
                nairaDelta = -500L,
                energyDelta = +16,
                sanityDelta = +10,
                credDelta = +8
            )
        ),
        CampusSwipeCard(
            id = "swipe_shuttle_overload",
            category = "CAMPUS TRANSIT",
            location = "Odim Gate Park",
            characterName = "Shuttle Driver 'Oga Emma'",
            characterEmoji = "🚌",
            prompt = "Rain is drizzling and the shuttle is packed 4-per-row. Driver yells 'Enter lap or wait 30 minutes!' Your quiz starts in 6 minutes.",
            leftChoice = SwipeChoiceOutcome(
                stampText = "TREK FAST",
                actionLabel = "Power-walk in rain",
                resultNarrative = "Your shoes met Nsukka red mud, but you burst into the hall right as attendance closed!",
                energyDelta = -10,
                prepDelta = +8,
                credDelta = +5
            ),
            rightChoice = SwipeChoiceOutcome(
                stampText = "SQUEEZE IN!",
                actionLabel = "Hop in (-₦200)",
                resultNarrative = "Zero legroom, maximum hostel banter! You traded notes with a genius beside you on the ride.",
                nairaDelta = -200L,
                sanityDelta = +8,
                prepDelta = +10,
                credDelta = +6
            )
        ),
        CampusSwipeCard(
            id = "swipe_nepa_cheer",
            category = "HOSTEL LIFE",
            location = "Hostel Corridor",
            characterName = "Roommate Tunde",
            characterEmoji = "💡",
            prompt = "UP NEPA!! Light just flashed back at 11:30 PM after 18 hours! Your phone is 4% and the socket strip only has ONE open port.",
            leftChoice = SwipeChoiceOutcome(
                stampText = "SHARE PORT",
                actionLabel = "Split 30 mins each",
                resultNarrative = "True hostel brotherhood! Tunde later hooked you up with his crisp typed lecture PDFs.",
                sanityDelta = +8,
                prepDelta = +8,
                credDelta = +10
            ),
            rightChoice = SwipeChoiceOutcome(
                stampText = "PLUG & IRON!",
                actionLabel = "Plug phone + kettle",
                resultNarrative = "You charged to 90% and boiled midnight Indomie before the breaker tripped—pure chaos!",
                energyDelta = +12,
                sanityDelta = +6,
                credDelta = +4
            )
        ),
        CampusSwipeCard(
            id = "swipe_whatsapp_tv",
            category = "VIRAL CLOUT",
            location = "Ekpo Ref Steps",
            characterName = "UNN Drip Cam TV",
            characterEmoji = "📸",
            prompt = "A viral UNN street-interview cameraman shoves a mic in your face: 'Rate your department's drip 1–10 and freestyle a line!'",
            leftChoice = SwipeChoiceOutcome(
                stampText = "PLAY COOL",
                actionLabel = "Give witty 1-liner",
                resultNarrative = "Short, classy, meme-worthy! Your clip got 12k views on campus status TVs overnight.",
                sanityDelta = +8,
                credDelta = +10,
                cloutDelta = +5
            ),
            rightChoice = SwipeChoiceOutcome(
                stampText = "DROP BARS!",
                actionLabel = "Full Afrobeats freestyle",
                resultNarrative = "The whole Ekpo Ref walkway started hyping the beat! Instant campus celebrity status!",
                energyDelta = -8,
                sanityDelta = +12,
                credDelta = +18,
                cloutDelta = +8,
                badgeAwarded = "Ekpo Ref Viral Star"
            )
        ),
        CampusSwipeCard(
            id = "swipe_night_class_sleep",
            category = "ACADEMICS",
            location = "Carver Building",
            characterName = "Chuka '5.0'",
            characterEmoji = "📚",
            prompt = "It's 2:15 AM at Carver Night Class. Your eyelids weigh 50kg, and Chuka offers you extra-strong Nescafe mixed with Coke.",
            leftChoice = SwipeChoiceOutcome(
                stampText = "POWER NAP",
                actionLabel = "25-min desk nap",
                resultNarrative = "You woke up refreshed with a clear head and solved three tough derivation problems!",
                energyDelta = +8,
                sanityDelta = +8,
                prepDelta = +9
            ),
            rightChoice = SwipeChoiceOutcome(
                stampText = "FULL SEND!",
                actionLabel = "Drink rocket fuel",
                resultNarrative = "Your brain entered 4K ultra-HD mode! You finished the entire past-question booklet by dawn.",
                energyDelta = -12,
                sanityDelta = -4,
                prepDelta = +18,
                credDelta = +6
            )
        ),
        CampusSwipeCard(
            id = "swipe_odim_thrift_flip",
            category = "SIDE HUSTLE",
            location = "Odim Market",
            characterName = "Chinedu Thrift Plug",
            characterEmoji = "🧥",
            prompt = "A vendor opens a fresh bale of vintage varsity jackets for ₦4,000 each. You spot a rare designer bomber nobody noticed yet!",
            leftChoice = SwipeChoiceOutcome(
                stampText = "WEAR IT!",
                actionLabel = "Keep for campus drip",
                resultNarrative = "Every head turned along University Road! Street Cred went vertical!",
                nairaDelta = -4000L,
                sanityDelta = +12,
                credDelta = +16
            ),
            rightChoice = SwipeChoiceOutcome(
                stampText = "FLIP FOR ₦11K",
                actionLabel = "Resell at Hilltop",
                resultNarrative = "Sold to a Hilltop senior in 20 minutes flat! Clean +₦7,000 profit in your OPay!",
                nairaDelta = +7000L,
                energyDelta = -6,
                credDelta = +8
            )
        ),
        CampusSwipeCard(
            id = "swipe_course_rep_tip",
            category = "LECTURE HALL",
            location = "Abuja Building",
            characterName = "Course Rep Ada",
            characterEmoji = "📣",
            prompt = "The lecturer is 40 minutes late and half the hall is sneaking out to Bush Bar. Suddenly, whispers say he's parking outside!",
            leftChoice = SwipeChoiceOutcome(
                stampText = "DIP TO SUB",
                actionLabel = "Sneak out for vibes",
                resultNarrative = "He actually cancelled class! You enjoyed chilled Zobo and zero stress at SUB.",
                energyDelta = +10,
                sanityDelta = +12,
                credDelta = +4
            ),
            rightChoice = SwipeChoiceOutcome(
                stampText = "HOLD SEAT!",
                actionLabel = "Stay front row",
                resultNarrative = "He walked in 2 minutes later and awarded +5 bonus attendance marks to everyone seated!",
                energyDelta = -6,
                prepDelta = +14,
                cloutDelta = +5
            )
        ),
        CampusSwipeCard(
            id = "swipe_franco_bet",
            category = "SPORTS BANTER",
            location = "Franco Pitch",
            characterName = "Coach Emeka",
            characterEmoji = "⚽",
            prompt = "Engineering vs Social Sciences is tied 1-1 in the 88th minute! The winger cramps up and Coach waves YOU off the touchline!",
            leftChoice = SwipeChoiceOutcome(
                stampText = "HYPE CROWD",
                actionLabel = "Lead the stadium chant",
                resultNarrative = "Your thunderous trumpet & chant rattled the opponent keeper — your faculty scored on the corner!",
                sanityDelta = +10,
                credDelta = +10,
                cloutDelta = +10
            ),
            rightChoice = SwipeChoiceOutcome(
                stampText = "SUB IN!",
                actionLabel = "Lace up & score!",
                resultNarrative = "Top-bins curler in stoppage time! Students carried you shoulder-high around Franco Pitch!",
                energyDelta = -12,
                sanityDelta = +14,
                credDelta = +20,
                badgeAwarded = "Franco Pitch Hero"
            )
        ),
        CampusSwipeCard(
            id = "swipe_sug_poster_war",
            category = "POLITICS",
            location = "Freedom Square",
            characterName = "Comrade Kalu",
            characterEmoji = "🗳️",
            prompt = "A rival campaign crew asks you to join their midnight poster walk across Zik's Flats for ₦6,000 cash + shoutout.",
            leftChoice = SwipeChoiceOutcome(
                stampText = "BUILD OWN BRAND",
                actionLabel = "Host town-hall gist",
                resultNarrative = "You stayed independent and led a viral welfare debate that won over uncommitted halls!",
                energyDelta = -8,
                cloutDelta = +16,
                credDelta = +8
            ),
            rightChoice = SwipeChoiceOutcome(
                stampText = "TAKE THE BAG",
                actionLabel = "Join mobilization (+₦6k)",
                resultNarrative = "Easy midnight cash and instant connections with the hall governors!",
                nairaDelta = +6000L,
                energyDelta = -10,
                cloutDelta = +10
            )
        ),
        CampusSwipeCard(
            id = "swipe_bush_bar_karaoke",
            category = "NIGHTLIFE",
            location = "Bush Bar Acoustic Stage",
            characterName = "DJ Lioness",
            characterEmoji = "🎤",
            prompt = "DJ cuts the beat right at the chorus of 'Last Last' and points the spotlight dead at your table!",
            leftChoice = SwipeChoiceOutcome(
                stampText = "BUY ROUND",
                actionLabel = "Toast the table (-₦2k)",
                resultNarrative = "Big baller energy! Everyone cheered your name and invited you to the next VIP rooftop party.",
                nairaDelta = -2000L,
                sanityDelta = +14,
                credDelta = +14
            ),
            rightChoice = SwipeChoiceOutcome(
                stampText = "OWN THE MIC!",
                actionLabel = "Belt the chorus",
                resultNarrative = "Absolute goosebumps! The entire Bush Bar sang along with phone flashlights raised!",
                energyDelta = -6,
                sanityDelta = +16,
                credDelta = +15,
                cloutDelta = +6
            )
        ),
        CampusSwipeCard(
            id = "swipe_tech_hackathon",
            category = "INNOVATION",
            location = "Roar Nigeria Hub",
            characterName = "Hub Lead Adaobi",
            characterEmoji = "💻",
            prompt = "A 3-hour student pitch sprint just opened! Teams need a crisp presenter to pitch a Campus Shuttle tracker app.",
            leftChoice = SwipeChoiceOutcome(
                stampText = "CODE BACKEND",
                actionLabel = "Build the prototype",
                resultNarrative = "Clean architecture! Judges praised the tech stack and dropped a ₦9,000 innovation stipend!",
                nairaDelta = +9000L,
                energyDelta = -12,
                prepDelta = +12
            ),
            rightChoice = SwipeChoiceOutcome(
                stampText = "PITCH ON STAGE",
                actionLabel = "Deliver Steve Jobs pitch",
                resultNarrative = "Standing ovation at Roar Hub! You won ₦8,000 prize money plus huge campus clout!",
                nairaDelta = +8000L,
                energyDelta = -10,
                credDelta = +12,
                cloutDelta = +12
            )
        ),
        CampusSwipeCard(
            id = "swipe_library_crush",
            category = "ROMANCE & VIBES",
            location = "JP Clark Library",
            characterName = "Mystery Scholar",
            characterEmoji = "✨",
            prompt = "The cutest student in your faculty slides a sticky note across the library table: 'Swap notes + iced Zobo after this chapter?'",
            leftChoice = SwipeChoiceOutcome(
                stampText = "LOCK IN FIRST",
                actionLabel = "Study 1 hr then link",
                resultNarrative = "Disciplined AND smooth! You crushed two chapters and still secured a great Zobo walk!",
                energyDelta = -4,
                sanityDelta = +10,
                prepDelta = +12,
                credDelta = +6
            ),
            rightChoice = SwipeChoiceOutcome(
                stampText = "INSTANT YES!",
                actionLabel = "Grab Zobo now (-₦1k)",
                resultNarrative = "Two hours of non-stop laughter under the mango trees! Sanity restored to pure bliss!",
                nairaDelta = -1000L,
                sanityDelta = +18,
                credDelta = +10
            )
        )
    )

    fun nextSwipeCard(swipedIds: Set<String>, seedOffset: Int): CampusSwipeCard {
        val unseen = swipeDeck.filterNot { swipedIds.contains(it.id) }
        val pool = if (unseen.isNotEmpty()) unseen else swipeDeck
        return pool[abs(seedOffset) % pool.size]
    }

    // --- CBT EXAM BLITZ QUESTION BANK & REWARD ENGINE ---
    val cbtQuestionBank: List<CbtQuizQuestion> = listOf(
        CbtQuizQuestion("q1", "UNN 101", "What is the official motto of the University of Nigeria, Nsukka?", listOf("To Restore the Dignity of Man", "Knowledge and Character", "For Learning and Culture", "Greatness Through Merit"), 0),
        CbtQuizQuestion("q2", "UNN 101", "In what year was the University of Nigeria, Nsukka formally opened?", listOf("1948", "1960", "1965", "1972"), 1),
        CbtQuizQuestion("q3", "UNN 101", "Who founded the University of Nigeria, Nsukka?", listOf("Chief Obafemi Awolowo", "Dr. Nnamdi Azikiwe", "Sir Tafawa Balewa", "Prof. Chinua Achebe"), 1),
        CbtQuizQuestion("q4", "GS 101", "Which iconic UNN venue hosts major convocations & student events?", listOf("Margaret Ekpo Refectory", "Zik's Botanical Cave", "Odim Roundabout", "Hilltop Borehole"), 0),
        CbtQuizQuestion("q5", "GS 105", "Which planet is known as the Red Planet in Natural Sciences?", listOf("Venus", "Jupiter", "Mars", "Saturn"), 2),
        CbtQuizQuestion("q6", "GS 101", "In Use of English, a word opposite in meaning to another is called?", listOf("Synonym", "Homonym", "Antonym", "Acronym"), 2),
        CbtQuizQuestion("q7", "COS 101", "Which data structure operates on Last-In, First-Out (LIFO)?", listOf("Queue", "Stack", "Linked List", "Hash Map"), 1),
        CbtQuizQuestion("q8", "UNN LIFE", "What is the iconic steamed Bambara nut delicacy famous in Nsukka?", listOf("Puff-Puff", "Hot Okpa", "Kilishi", "Boli"), 1),
        CbtQuizQuestion("q9", "GS 103", "Which of Nigeria's universities was the first indigenous autonomous university?", listOf("UNILAG", "ABU Zaria", "University of Nigeria, Nsukka", "UNIBEN"), 2),
        CbtQuizQuestion("q10", "GS 207", "What is the chemical symbol for Gold?", listOf("Gd", "Ag", "Au", "Go"), 2),
        CbtQuizQuestion("q11", "POL 101", "What does the famous Nigerian student union slogan 'Aluta Continua' mean?", listOf("The struggle continues", "Exams are postponed", "Victory is free", "Water is flowing"), 0),
        CbtQuizQuestion("q12", "MTH 111", "What is the derivative of f(x) = 3x² with respect to x?", listOf("3x", "6x", "x³", "9x"), 1),
        CbtQuizQuestion("q13", "GS 101", "Identify the figure of speech: 'The Nsukka sun smiled fiercely on Odim Gate.'", listOf("Oxymoron", "Personification", "Alliteration", "Irony"), 1),
        CbtQuizQuestion("q14", "UNN 101", "What are male and female students of UNN proudly called?", listOf("Eagles & Hawks", "Lions & Lionesses", "Titans & Queens", "Panthers & Cubs"), 1),
        CbtQuizQuestion("q15", "COS 201", "In binary, what decimal number does 1010 represent?", listOf("8", "10", "12", "14"), 1),
        CbtQuizQuestion("q16", "GS 105", "What is the powerhouse organelle of a biological cell?", listOf("Ribosome", "Nucleus", "Mitochondria", "Golgi body"), 2),
        CbtQuizQuestion("q17", "UNN LIFE", "Which famous UNN spot is known as the heart of student union rallies?", listOf("Freedom Square", "Carver Roof", "Vet Pond", "Second Gate Carwash"), 0),
        CbtQuizQuestion("q18", "GS 101", "Which sentence is grammatically correct?", listOf("Neither the students nor the rep were late.", "Neither the students nor the rep was late.", "Each of the boys have a pen.", "She don't like night class."), 1)
    )

    fun evaluateCbtBlitzReward(
        correctCount: Int,
        totalAnswered: Int,
        maxCombo: Int,
        weather: CampusWeather
    ): MiniGameRewardResult {
        val score = correctCount * 120 + maxCombo * 50
        val rank = when {
            correctCount >= 8 || maxCombo >= 6 -> "S"
            correctCount >= 5 -> "A"
            correctCount >= 3 -> "B"
            else -> "C"
        }
        val basePrep = (6 + correctCount * 3 + maxCombo).coerceIn(6, 30)
        val prepGain = (basePrep * weather.prepMultiplier).roundToInt()
        val masteryGain = (5 + correctCount * 2).coerceIn(5, 22)
        val scholarshipNaira = if (correctCount >= 5) {
            ((correctCount * 1200L + maxCombo * 400L) * weather.nairaMultiplier).roundToInt().toLong()
        } else {
            (correctCount * 500L)
        }
        val credGain = if (rank == "S" || rank == "A") 8 else 3
        val badge = if (rank == "S") "CBT Blitz Prodigy" else null
        return MiniGameRewardResult(
            gameType = CampusMiniGameType.CBT_BLITZ,
            score = score,
            maxCombo = maxCombo,
            rankGrade = rank,
            nairaDelta = scholarshipNaira,
            energyDelta = -CampusMiniGameType.CBT_BLITZ.energyCost,
            sanityDelta = if (correctCount >= 4) +6 else -2,
            prepDelta = prepGain,
            credDelta = credGain,
            cloutDelta = if (rank == "S") 6 else 2,
            courseMasteryBoost = masteryGain,
            badgeAwarded = badge,
            summaryText = "CBT Blitz Rank $rank! $correctCount/$totalAnswered right (${maxCombo}x streak) -> +$prepGain Prep, +$masteryGain% Mastery, +₦$scholarshipNaira!"
        )
    }

    // --- OKPA & SHAWARMA RUSH ORDER GENERATOR & REWARDS ---
    private val rushCustomers = listOf(
        "Chidi (300L)" to "😎",
        "Ngozi (Law)" to "💁🏾‍♀️",
        "Tobi (Engr)" to "🧢",
        "Amara (Med)" to "🩺",
        "Uche (SUG)" to "📢",
        "Kemi (Arts)" to "✨"
    )

    fun generateSnackOrder(orderId: Int, difficultyStep: Int, random: Random = Random.Default): SnackRushOrder {
        val (name, emoji) = rushCustomers[orderId % rushCustomers.size]
        val itemCount = when {
            difficultyStep < 2 -> 2
            difficultyStep < 5 -> 3
            else -> 4
        }
        val allSnacks = CampusSnackItem.entries
        val picked = List(itemCount) { allSnacks[random.nextInt(allSnacks.size)] }
        val timeAllowance = (10.5f - difficultyStep * 0.45f).coerceAtLeast(6.0f)
        return SnackRushOrder(
            id = orderId,
            customerName = name,
            customerEmoji = emoji,
            items = picked,
            maxTimeSec = timeAllowance
        )
    }

    fun evaluateOkpaRushReward(
        ordersServed: Int,
        maxCombo: Int,
        rawCashEarned: Long,
        weather: CampusWeather
    ): MiniGameRewardResult {
        val rank = when {
            ordersServed >= 8 -> "S"
            ordersServed >= 5 -> "A"
            ordersServed >= 3 -> "B"
            else -> "C"
        }
        val tipBonus = maxCombo * 750L
        val totalNaira = ((rawCashEarned + tipBonus).coerceAtLeast(1500L) * weather.nairaMultiplier).roundToInt().toLong()
        val credGain = ((4 + ordersServed * 2) * weather.credMultiplier).roundToInt().coerceAtMost(24)
        val badge = if (ordersServed >= 7) "SUB Okpa Tycoon" else null
        return MiniGameRewardResult(
            gameType = CampusMiniGameType.OKPA_RUSH,
            score = (ordersServed * 150 + maxCombo * 60),
            maxCombo = maxCombo,
            rankGrade = rank,
            nairaDelta = totalNaira,
            energyDelta = -CampusMiniGameType.OKPA_RUSH.energyCost,
            sanityDelta = if (ordersServed >= 4) +6 else 0,
            prepDelta = 0,
            credDelta = credGain,
            cloutDelta = if (rank == "S") 8 else 3,
            courseMasteryBoost = 0,
            badgeAwarded = badge,
            summaryText = "Okpa Rush Rank $rank! Served $ordersServed hungry Lions (${maxCombo}x combo) -> Earned +₦$totalNaira & +$credGain Cred!"
        )
    }

    // --- AFROBEATS RHYTHM DROP SCORING & REWARDS ---
    enum class RhythmHitGrade(val label: String, val points: Int) {
        PERFECT("PERFECT! 🔥", 150),
        GREAT("GREAT! ✨", 90),
        MISS("MISS", 0)
    }

    fun judgeRhythmTap(noteYFraction: Float, hitLineYFraction: Float = 0.84f): RhythmHitGrade {
        val diff = abs(noteYFraction - hitLineYFraction)
        return when {
            diff <= 0.085f -> RhythmHitGrade.PERFECT
            diff <= 0.165f -> RhythmHitGrade.GREAT
            else -> RhythmHitGrade.MISS
        }
    }

    fun evaluateAfrobeatsDropReward(
        perfectHits: Int,
        greatHits: Int,
        maxCombo: Int,
        hasSpeakerGear: Boolean,
        weather: CampusWeather
    ): MiniGameRewardResult {
        val totalHits = perfectHits + greatHits
        val score = perfectHits * 150 + greatHits * 90 + maxCombo * 40
        val rank = when {
            score >= 2200 -> "S"
            score >= 1300 -> "A"
            score >= 650 -> "B"
            else -> "C"
        }
        val speakerBonus = if (hasSpeakerGear) 5 else 0
        val sanityGain = (8 + totalHits / 2).coerceIn(8, 28)
        val credGain = (((6 + totalHits / 2 + speakerBonus) * weather.credMultiplier).roundToInt()).coerceAtMost(28)
        val cloutGain = (((4 + maxCombo / 2) * weather.cloutMultiplier).roundToInt()).coerceAtMost(20)
        val tipNaira = if (rank == "S" || rank == "A") 4500L else 1500L
        val badge = if (rank == "S") "Lion FM Headline DJ" else null
        return MiniGameRewardResult(
            gameType = CampusMiniGameType.AFROBEATS_DROP,
            score = score,
            maxCombo = maxCombo,
            rankGrade = rank,
            nairaDelta = tipNaira,
            energyDelta = -CampusMiniGameType.AFROBEATS_DROP.energyCost,
            sanityDelta = sanityGain,
            prepDelta = 0,
            credDelta = credGain,
            cloutDelta = cloutGain,
            courseMasteryBoost = 0,
            badgeAwarded = badge,
            summaryText = "Lion FM Drop Rank $rank! $perfectHits Perfects (${maxCombo}x streak) -> +$sanityGain Sanity, +$credGain Cred, +$cloutGain Clout!"
        )
    }

    // --- CAMPUS SHUTTLE DASH RUNNER REWARDS ---
    fun evaluateShuttleDashReward(
        collectiblesGrabbed: Int,
        distanceScore: Int,
        crashes: Int,
        weather: CampusWeather
    ): MiniGameRewardResult {
        val finalScore = (distanceScore + collectiblesGrabbed * 120 - crashes * 80).coerceAtLeast(100)
        val rank = when {
            finalScore >= 1600 && crashes <= 1 -> "S"
            finalScore >= 1000 -> "A"
            finalScore >= 550 -> "B"
            else -> "C"
        }
        val nairaEarned = ((collectiblesGrabbed * 900L + 1500L) * weather.nairaMultiplier).roundToInt().toLong()
        val energyGain = (6 + collectiblesGrabbed * 2 - crashes * 4).coerceIn(-6, 26)
        val credGain = ((4 + collectiblesGrabbed) * weather.credMultiplier).roundToInt().coerceAtMost(22)
        val prepGain = (collectiblesGrabbed / 2).coerceIn(0, 10)
        val badge = if (rank == "S") "Nsukka Road Sprinter" else null
        return MiniGameRewardResult(
            gameType = CampusMiniGameType.SHUTTLE_DASH,
            score = finalScore,
            maxCombo = collectiblesGrabbed,
            rankGrade = rank,
            nairaDelta = nairaEarned,
            energyDelta = energyGain,
            sanityDelta = if (crashes == 0) +10 else +3,
            prepDelta = prepGain,
            credDelta = credGain,
            cloutDelta = if (rank == "S") 7 else 2,
            courseMasteryBoost = if (prepGain >= 4) 6 else 0,
            badgeAwarded = badge,
            summaryText = "Shuttle Dash Rank $rank! Grabbed $collectiblesGrabbed campus drops -> +₦$nairaEarned, ${if (energyGain >= 0) "+$energyGain" else "$energyGain"} Energy, +$credGain Cred!"
        )
    }

    // --- ODIM LUCKY HUSTLE SPIN WHEEL (8 WEDGES) ---
    val luckyWheelSegments: List<LuckyWheelSegment> = listOf(
        LuckyWheelSegment(
            id = "wheel_urgent_2k",
            shortLabel = "Urgent ₦5k",
            emoji = "💸",
            narrative = "Rich Uncle just dropped 'Urgent ₦5,000' straight into your OPay!",
            nairaDelta = +5000L,
            sanityDelta = +8
        ),
        LuckyWheelSegment(
            id = "wheel_okpa_feast",
            shortLabel = "Free Okpa!",
            emoji = "🫔",
            narrative = "Mama Nkechi crowned you Customer of the Week with 3 steaming Okpa wraps!",
            energyDelta = +24,
            sanityDelta = +12
        ),
        LuckyWheelSegment(
            id = "wheel_past_q_leak",
            shortLabel = "Hot Past Qs",
            emoji = "📘",
            narrative = "A 500L scholar slipped you the golden spiral-bound past-question anthology!",
            prepDelta = +16,
            sanityDelta = +6
        ),
        LuckyWheelSegment(
            id = "wheel_viral_reel",
            shortLabel = "Viral Drip!",
            emoji = "🔥",
            narrative = "Your Nsukka fit check hit 25k likes on UNN Reels! Street Cred exploded!",
            credDelta = +16,
            cloutDelta = +8
        ),
        LuckyWheelSegment(
            id = "wheel_jackpot_15k",
            shortLabel = "₦15k JACKPOT",
            emoji = "👑",
            narrative = "JACKPOT!! Your Odim mini-importation batch sold out in 10 minutes (+₦15,000)!",
            nairaDelta = +15000L,
            credDelta = +10,
            badgeAwarded = "Odim Jackpot Lion"
        ),
        LuckyWheelSegment(
            id = "wheel_porter_tax",
            shortLabel = "Shuttle Traffic",
            emoji = "😅",
            narrative = "Caught in Odim Gate rush-hour banter — lost ₦800 on snacks, gained +8 Sanity laughs!",
            nairaDelta = -800L,
            sanityDelta = +8,
            credDelta = +4
        ),
        LuckyWheelSegment(
            id = "wheel_aluta_boost",
            shortLabel = "Aluta Roar",
            emoji = "📣",
            narrative = "Bello & Okija Halls chanted your name during hostel congress (+18 Political Clout)!",
            cloutDelta = +18,
            credDelta = +6
        ),
        LuckyWheelSegment(
            id = "wheel_power_nap",
            shortLabel = "AC Library Nap",
            emoji = "⚡",
            narrative = "Found the coldest AC corner on Library 3rd Floor — full recharge!",
            energyDelta = +28,
            sanityDelta = +14,
            prepDelta = +6
        )
    )

    fun resolveWheelIndex(index: Int): LuckyWheelSegment {
        return luckyWheelSegments[index.mod(luckyWheelSegments.size)]
    }

    // --- WEEKLY LION BUCKET-LIST MISSIONS ---
    val coreMissions: List<CampusMission> = listOf(
        CampusMission(
            id = "mission_pulse_3",
            title = "Campus Pulse Trendsetter",
            subtitle = "Swipe 3 Campus Pulse dilemma cards",
            emoji = "🃏",
            targetCount = 3,
            rewardNaira = 6000L,
            rewardClout = 8,
            rewardCred = 8,
            rewardSanity = 6
        ),
        CampusMission(
            id = "mission_arcade_2",
            title = "Den Arcade Champion",
            subtitle = "Play 2 Campus Arcade mini-games",
            emoji = "🕹️",
            targetCount = 2,
            rewardNaira = 8500L,
            rewardClout = 6,
            rewardCred = 10,
            rewardSanity = 8
        ),
        CampusMission(
            id = "mission_okpa_4",
            title = "SUB Food Hustler",
            subtitle = "Serve 4 orders in Okpa & Shawarma Rush",
            emoji = "🌯",
            targetCount = 4,
            rewardNaira = 10000L,
            rewardClout = 5,
            rewardCred = 12,
            rewardSanity = 5
        ),
        CampusMission(
            id = "mission_high_cred",
            title = "Campus Heavyweight",
            subtitle = "Reach 50+ Street Cred or Political Clout",
            emoji = "🦁",
            targetCount = 50,
            rewardNaira = 12000L,
            rewardClout = 10,
            rewardCred = 10,
            rewardSanity = 10
        )
    )

    fun computeMissions(
        career: StudentCareer,
        session: FunSessionProgress
    ): List<MissionProgressSnapshot> {
        return coreMissions.map { mission ->
            val progress = when (mission.id) {
                "mission_pulse_3" -> session.swipesCompleted
                "mission_arcade_2" -> session.miniGamesPlayed
                "mission_okpa_4" -> session.okpaOrdersServed
                "mission_high_cred" -> maxOf(career.streetCred, career.politicalClout).toInt()
                else -> 0
            }
            MissionProgressSnapshot(
                mission = mission,
                currentCount = progress,
                isClaimed = session.claimedMissionIds.contains(mission.id)
            )
        }
    }

    fun buildStatChips(
        nairaDelta: Long = 0L,
        energyDelta: Int = 0,
        sanityDelta: Int = 0,
        prepDelta: Int = 0,
        credDelta: Int = 0,
        cloutDelta: Int = 0
    ): List<StatFeedbackChip> {
        return buildList {
            if (nairaDelta != 0L) {
                val sign = if (nairaDelta > 0) "+" else "-"
                add(StatFeedbackChip("${sign}₦${abs(nairaDelta)}", nairaDelta > 0))
            }
            if (energyDelta != 0) add(StatFeedbackChip("${if (energyDelta > 0) "+" else ""}$energyDelta Energy", energyDelta > 0))
            if (sanityDelta != 0) add(StatFeedbackChip("${if (sanityDelta > 0) "+" else ""}$sanityDelta Sanity", sanityDelta > 0))
            if (prepDelta != 0) add(StatFeedbackChip("${if (prepDelta > 0) "+" else ""}$prepDelta Prep", prepDelta > 0))
            if (credDelta != 0) add(StatFeedbackChip("${if (credDelta > 0) "+" else ""}$credDelta Cred", credDelta > 0))
            if (cloutDelta != 0) add(StatFeedbackChip("${if (cloutDelta > 0) "+" else ""}$cloutDelta Clout", cloutDelta > 0))
        }
    }
}
