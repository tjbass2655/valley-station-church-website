/*
  Valley Station Church of God • Youth & Children's Ministry
  52 weekly lessons for 2027. The first lesson appears on January 3, 2027
  (or as a preview before launch). New lessons begin on Sundays at midnight
  in the church's Louisville, Kentucky time zone.
  After 2027 the final lesson remains until a new curriculum is installed.
  No personal information is collected. No external services are required.
*/
(() => {
  'use strict';

  const lessons = [
 {
  "theme": "Staying rooted in God's Word",
  "verseRef": "Psalm 119:11",
  "verseTemplate": "Thy word have I hid in mine [[heart]], that I might not sin against thee.",
  "story": "Jesus in the temple",
  "storyRef": "Luke 2:41-52",
  "summary": "At twelve years old, Jesus listened to the teachers in the temple and asked them questions. He grew in wisdom.",
  "quiz": "Where did Mary and Joseph find Jesus?",
  "answer": "In the temple, sitting among the teachers.",
  "kidsActivity": "Draw a Bible and write your favorite verse on it.",
  "youthRef": "2 Timothy 3:16-17",
  "devotional": "Scripture helps shape what we believe and how we live. Make God's Word part of your everyday decisions.",
  "youthChallenge": "Set aside five minutes to read the Bible each day.",
  "youthQuestion": "What can Scripture teach you about your choices?",
  "familyQuestion": "What is one Bible verse our family wants to remember?",
  "familyActivity": "Choose a family Bible reading time and pray together before reading."
 },
 {
  "theme": "God made me with purpose",
  "verseRef": "Psalm 139:14",
  "verseTemplate": "I will praise thee; for I am fearfully and [[wonderfully]] made",
  "story": "Creation",
  "storyRef": "Genesis 1:1-31",
  "summary": "God made the heavens, the earth and living things. He made people in His image and saw that His creation was very good.",
  "quiz": "In whose image did God create people?",
  "answer": "In His own image.",
  "kidsActivity": "Draw something God created that makes you thankful.",
  "youthRef": "Ephesians 2:10",
  "devotional": "Your value comes from God, not from likes, grades or comparisons. He made you for a life of good works.",
  "youthChallenge": "Tell someone one thing you appreciate about them.",
  "youthQuestion": "How does knowing God made you affect the way you see yourself?",
  "familyQuestion": "What makes each person in our family special?",
  "familyActivity": "Take a walk and thank God for three things He made."
 },
 {
  "theme": "Trusting God's promises",
  "verseRef": "Proverbs 3:5",
  "verseTemplate": "Trust in the LORD with all thine [[heart]]; and lean not unto thine own understanding.",
  "story": "Noah's ark",
  "storyRef": "Genesis 6:13-22; 9:8-17",
  "summary": "Noah obeyed God and built an ark. After the flood, God gave a rainbow as a sign of His covenant.",
  "quiz": "What sign did God give Noah?",
  "answer": "A rainbow.",
  "kidsActivity": "Draw a rainbow and write one reason you can trust God.",
  "youthRef": "Hebrews 11:7",
  "devotional": "Noah obeyed even when he could not see what lay ahead. Faith means trusting God's character even when the future is uncertain.",
  "youthChallenge": "Pray about one uncertain situation this week.",
  "youthQuestion": "When is it difficult to trust what God says?",
  "familyQuestion": "What has God helped our family through?",
  "familyActivity": "Share a story of God's faithfulness and pray for someone facing uncertainty."
 },
 {
  "theme": "Following God's direction",
  "verseRef": "Proverbs 16:9",
  "verseTemplate": "A man's heart deviseth his way: but the LORD [[directeth]] his steps.",
  "story": "Abraham follows God",
  "storyRef": "Genesis 12:1-9",
  "summary": "God told Abram to leave his home for a land He would show him. Abram went in faith.",
  "quiz": "What did Abram do when God called him?",
  "answer": "He obeyed and went.",
  "kidsActivity": "Draw a path with footsteps and write a good choice on each one.",
  "youthRef": "Hebrews 11:8",
  "devotional": "Following God is not the same as knowing every detail. Take the next faithful step instead of demanding the entire plan.",
  "youthChallenge": "Ask God to guide one upcoming decision.",
  "youthQuestion": "What is the next right thing you can do?",
  "familyQuestion": "How do we seek God's direction as a family?",
  "familyActivity": "Pray together before a family decision and talk about wise choices."
 },
 {
  "theme": "Choosing peace",
  "verseRef": "Romans 12:18",
  "verseTemplate": "If it be possible, as much as lieth in you, live [[peaceably]] with all men.",
  "story": "Abraham and Lot",
  "storyRef": "Genesis 13:5-12",
  "summary": "When their herdsmen argued, Abram offered Lot a choice of land and sought peace between their families.",
  "quiz": "Why did Abram and Lot separate?",
  "answer": "Their herdsmen were quarreling and the land could not support them together.",
  "kidsActivity": "Practice sharing a toy or taking turns.",
  "youthRef": "Matthew 5:9",
  "devotional": "Peacemaking requires courage and humility. It does not mean accepting harm or pretending conflict is harmless.",
  "youthChallenge": "Choose a respectful way to settle a disagreement, with help from a trusted adult if needed.",
  "youthQuestion": "What is the difference between keeping quiet and making peace?",
  "familyQuestion": "How can we handle disagreements kindly?",
  "familyActivity": "Practice listening without interrupting during a family conversation."
 },
 {
  "theme": "Forgiving others",
  "verseRef": "Ephesians 4:32",
  "verseTemplate": "And be ye kind one to another, tenderhearted, [[forgiving]] one another",
  "story": "Joseph forgives his brothers",
  "storyRef": "Genesis 45:1-15",
  "summary": "Joseph's brothers had hurt him, but he forgave them and welcomed his family during a famine.",
  "quiz": "Who did Joseph reveal himself to?",
  "answer": "His brothers.",
  "kidsActivity": "Draw a heart and write the word forgive inside.",
  "youthRef": "Colossians 3:13",
  "devotional": "Forgiveness releases the desire for revenge. It does not require returning to an unsafe situation or hiding wrongdoing.",
  "youthChallenge": "Pray for help letting go of resentment; ask a trusted adult for help if you are being hurt.",
  "youthQuestion": "Why is forgiveness sometimes hard?",
  "familyQuestion": "What can we do when we hurt someone's feelings?",
  "familyActivity": "Practice a sincere apology and talk about healthy forgiveness."
 },
 {
  "theme": "Courage to obey",
  "verseRef": "Joshua 1:9",
  "verseTemplate": "Be strong and of a good [[courage]]; be not afraid",
  "story": "Moses and the burning bush",
  "storyRef": "Exodus 3:1-12",
  "summary": "God called Moses from a burning bush to help rescue His people. God promised to be with him.",
  "quiz": "What unusual sight caught Moses' attention?",
  "answer": "A bush that burned but was not consumed.",
  "kidsActivity": "Draw a bush and write God's promise to be with us.",
  "youthRef": "Exodus 4:10-12",
  "devotional": "Moses felt inadequate, yet God called him to serve. Your limitations do not disqualify you from obeying God.",
  "youthChallenge": "Volunteer for one small way to serve.",
  "youthQuestion": "What fear makes you hesitate to help others?",
  "familyQuestion": "How do we encourage one another to do hard things?",
  "familyActivity": "Name one brave step each family member can take this week."
 },
 {
  "theme": "God makes a way",
  "verseRef": "Exodus 14:14",
  "verseTemplate": "The LORD shall [[fight]] for you, and ye shall hold your peace.",
  "story": "Crossing the Red Sea",
  "storyRef": "Exodus 14:10-31",
  "summary": "When the Israelites were trapped, God opened a way through the sea. They crossed on dry ground.",
  "quiz": "What happened to the sea when Moses stretched out his hand?",
  "answer": "God divided it and made a path.",
  "kidsActivity": "Make a picture of a path through the sea.",
  "youthRef": "Psalm 46:1",
  "devotional": "God is our refuge in trouble. We can pray and seek wise help rather than responding to fear alone.",
  "youthChallenge": "Identify a trusted person you can ask for help if needed.",
  "youthQuestion": "How do you respond when a situation feels impossible?",
  "familyQuestion": "When have we experienced help in a difficult time?",
  "familyActivity": "Share a concern and pray for God's guidance and practical help."
 },
 {
  "theme": "Thankfulness for provision",
  "verseRef": "1 Thessalonians 5:18",
  "verseTemplate": "In every thing give [[thanks]]",
  "story": "Manna in the wilderness",
  "storyRef": "Exodus 16:11-18",
  "summary": "God provided manna for the Israelites to gather each morning in the wilderness.",
  "quiz": "What food did God provide from heaven?",
  "answer": "Manna.",
  "kidsActivity": "List or draw three blessings from God.",
  "youthRef": "Philippians 4:11-13",
  "devotional": "Contentment grows when we recognize God's provision instead of constantly comparing what we have with others.",
  "youthChallenge": "Start a gratitude list with one entry each day.",
  "youthQuestion": "What is something you often take for granted?",
  "familyQuestion": "What blessings do we sometimes forget?",
  "familyActivity": "Thank God for your daily needs and share something with someone else."
 },
 {
  "theme": "Loving God first",
  "verseRef": "Matthew 22:37",
  "verseTemplate": "Thou shalt love the Lord thy God with all thy [[heart]]",
  "story": "The Ten Commandments",
  "storyRef": "Exodus 20:1-17",
  "summary": "God gave His people commandments that taught them to worship Him and treat others rightly.",
  "quiz": "Who gave the commandments to the Israelites?",
  "answer": "God.",
  "kidsActivity": "Make a poster showing ways to love God and others.",
  "youthRef": "Matthew 22:36-40",
  "devotional": "Jesus taught that loving God and loving our neighbor are at the heart of God's commands. Faith touches every choice.",
  "youthChallenge": "Choose one habit that helps you put God first.",
  "youthQuestion": "What competes with God for your attention?",
  "familyQuestion": "What does loving God look like at home?",
  "familyActivity": "Turn off distractions for a few minutes and worship God together."
 },
 {
  "theme": "Faith that moves forward",
  "verseRef": "Hebrews 11:1",
  "verseTemplate": "Now faith is the substance of things hoped for, the [[evidence]] of things not seen.",
  "story": "Joshua and Jericho",
  "storyRef": "Joshua 6:1-20",
  "summary": "The Israelites followed God's instructions to march around Jericho. God brought down its walls.",
  "quiz": "What did the people do on the seventh day?",
  "answer": "They marched around the city seven times and shouted.",
  "kidsActivity": "Walk around a room and say one thing you trust God to do.",
  "youthRef": "Hebrews 11:30",
  "devotional": "Faith is not merely an idea; it is trusting God enough to respond in obedience. We can follow Him faithfully in ordinary life.",
  "youthChallenge": "Act on one clear biblical instruction this week.",
  "youthQuestion": "How can faith influence an ordinary decision?",
  "familyQuestion": "What is a practical way our family can obey God?",
  "familyActivity": "Choose one Scripture and put its teaching into practice together."
 },
 {
  "theme": "Jesus is our King",
  "verseRef": "John 12:13",
  "verseTemplate": "Hosanna: Blessed is the [[King]] of Israel that cometh in the name of the Lord.",
  "story": "Jesus enters Jerusalem",
  "storyRef": "John 12:12-19",
  "summary": "A crowd welcomed Jesus with palm branches and praise as He entered Jerusalem on a young donkey.",
  "quiz": "What did the crowd carry to welcome Jesus?",
  "answer": "Palm branches.",
  "kidsActivity": "Make a paper palm branch and write a word of praise.",
  "youthRef": "Philippians 2:5-11",
  "devotional": "Jesus is King, yet He humbled Himself. Following Him means choosing humility over status or popularity.",
  "youthChallenge": "Do a helpful task without seeking recognition.",
  "youthQuestion": "What does Jesus' humility teach you about leadership?",
  "familyQuestion": "How can we honor Jesus in our home?",
  "familyActivity": "Read the triumphal entry together and make a list of ways to praise Jesus."
 },
 {
  "theme": "Jesus is alive",
  "verseRef": "Luke 24:6",
  "verseTemplate": "He is not here, but is [[risen]]",
  "story": "The empty tomb",
  "storyRef": "Luke 24:1-12",
  "summary": "The women found Jesus' tomb empty. The angels announced that He had risen, just as He had said.",
  "quiz": "What did the women discover at the tomb?",
  "answer": "The stone was rolled away and Jesus had risen.",
  "kidsActivity": "Draw the empty tomb and write Jesus is alive.",
  "youthRef": "1 Corinthians 15:3-8, 20-22",
  "devotional": "Jesus died for our sins and rose again. His resurrection gives us hope beyond sin and death and calls us to live for Him.",
  "youthChallenge": "Tell someone why the resurrection matters.",
  "youthQuestion": "How does Jesus' resurrection give you hope?",
  "familyQuestion": "Why is Easter more than a holiday?",
  "familyActivity": "Read the resurrection account and thank Jesus for new life."
 },
 {
  "theme": "Learning to listen",
  "verseRef": "1 Samuel 3:10",
  "verseTemplate": "Speak; for thy servant [[heareth]].",
  "story": "God calls Samuel",
  "storyRef": "1 Samuel 3:1-10",
  "summary": "God called Samuel by name. With Eli's guidance, Samuel learned to listen and respond to God.",
  "quiz": "What did Samuel say when God called?",
  "answer": "Speak; for thy servant heareth.",
  "kidsActivity": "Spend a quiet moment praying and listening.",
  "youthRef": "James 1:19",
  "devotional": "Listening well means slowing down before speaking. Learn to listen to God's Word and to others with humility.",
  "youthChallenge": "Pause before responding in a difficult conversation.",
  "youthQuestion": "How do you recognize wise, biblical advice?",
  "familyQuestion": "What helps our family listen respectfully?",
  "familyActivity": "Read a short Scripture aloud and share what it teaches."
 },
 {
  "theme": "God sees the heart",
  "verseRef": "1 Samuel 16:7",
  "verseTemplate": "For man looketh on the outward appearance, but the LORD looketh on the [[heart]].",
  "story": "David is chosen",
  "storyRef": "1 Samuel 16:1-13",
  "summary": "Samuel expected a different person to become king, but God chose young David. God looks at the heart.",
  "quiz": "Who was chosen to become king?",
  "answer": "David.",
  "kidsActivity": "Draw a heart with three qualities God values.",
  "youthRef": "Proverbs 4:23",
  "devotional": "Online appearances and popularity do not define character. God cares about motives, integrity and love.",
  "youthChallenge": "Choose honesty when no one is watching.",
  "youthQuestion": "What is the difference between image and character?",
  "familyQuestion": "What kind of character do we admire?",
  "familyActivity": "Name a good character quality in each family member."
 },
 {
  "theme": "Courage when afraid",
  "verseRef": "Psalm 56:3",
  "verseTemplate": "What time I am afraid, I will [[trust]] in thee.",
  "story": "David and Goliath",
  "storyRef": "1 Samuel 17:32-50",
  "summary": "David trusted God and faced Goliath when others were afraid. God helped him defeat the giant.",
  "quiz": "What did David use against Goliath?",
  "answer": "A sling and a stone.",
  "kidsActivity": "Draw five stones and write a prayer on each one.",
  "youthRef": "2 Timothy 1:7",
  "devotional": "Courage does not mean never feeling afraid. God gives us strength to make faithful choices and seek help when needed.",
  "youthChallenge": "Pray about a fear and talk to a trusted adult if you need support.",
  "youthQuestion": "Where do you need God's courage?",
  "familyQuestion": "How can we support family members who feel afraid?",
  "familyActivity": "Share one worry and pray for courage together."
 },
 {
  "theme": "Being a faithful friend",
  "verseRef": "Proverbs 17:17",
  "verseTemplate": "A friend loveth at all [[times]]",
  "story": "David and Jonathan",
  "storyRef": "1 Samuel 18:1-4; 20:35-42",
  "summary": "Jonathan cared for David and helped protect him. They remained faithful friends even in a difficult situation.",
  "quiz": "Who was David's faithful friend?",
  "answer": "Jonathan.",
  "kidsActivity": "Make an encouraging card for a friend.",
  "youthRef": "John 15:12-13",
  "devotional": "Christian friendship means caring about another person's good, even when it costs us time or comfort. Healthy friends respect boundaries.",
  "youthChallenge": "Encourage a friend without expecting anything in return.",
  "youthQuestion": "What makes someone a trustworthy friend?",
  "familyQuestion": "How can we be better friends to others?",
  "familyActivity": "Send a thoughtful message or card to someone who needs encouragement."
 },
 {
  "theme": "Asking God for wisdom",
  "verseRef": "James 1:5",
  "verseTemplate": "If any of you lack [[wisdom]], let him ask of God",
  "story": "Solomon asks for wisdom",
  "storyRef": "1 Kings 3:5-14",
  "summary": "When God offered Solomon a gift, Solomon asked for an understanding heart to lead the people well.",
  "quiz": "What did Solomon ask God for?",
  "answer": "An understanding heart, or wisdom.",
  "kidsActivity": "Ask a parent or leader for advice about a good choice.",
  "youthRef": "Proverbs 3:13-18",
  "devotional": "Wisdom helps us live well, not just know facts. Seek God's Word and godly counsel when making decisions.",
  "youthChallenge": "Pray for wisdom before one decision.",
  "youthQuestion": "Who can help you make wise choices?",
  "familyQuestion": "What is one area where our family needs wisdom?",
  "familyActivity": "Share a decision and pray for wisdom together."
 },
 {
  "theme": "God cares for us",
  "verseRef": "1 Peter 5:7",
  "verseTemplate": "Casting all your care upon him; for he [[careth]] for you.",
  "story": "Elijah and the widow",
  "storyRef": "1 Kings 17:8-16",
  "summary": "A widow shared her small supply of food with Elijah. God provided flour and oil during the famine.",
  "quiz": "What two supplies did God keep providing?",
  "answer": "Flour and oil.",
  "kidsActivity": "Make a thank-you picture for someone who cares for you.",
  "youthRef": "Matthew 6:25-34",
  "devotional": "Jesus teaches us that our Father knows our needs. We can trust God while taking responsible steps and asking others for help.",
  "youthChallenge": "Check on someone who may need encouragement.",
  "youthQuestion": "What helps you remember that God cares for you?",
  "familyQuestion": "How can we care for someone in need?",
  "familyActivity": "Choose a practical way to help a neighbor or church member."
 },
 {
  "theme": "The Holy Spirit helps us",
  "verseRef": "Acts 1:8",
  "verseTemplate": "But ye shall receive [[power]], after that the Holy Ghost is come upon you",
  "story": "Pentecost",
  "storyRef": "Acts 2:1-21, 37-41",
  "summary": "On the Day of Pentecost, believers were filled with the Holy Spirit. Peter boldly told the crowd about Jesus.",
  "quiz": "What gift did God send to the believers?",
  "answer": "The Holy Spirit.",
  "kidsActivity": "Draw a flame as a reminder of Pentecost.",
  "youthRef": "Acts 1:8; Galatians 5:22-23",
  "devotional": "The Holy Spirit empowers believers to witness, guides us toward holy living and produces Christlike character in us.",
  "youthChallenge": "Pray for the Holy Spirit's help to share your faith lovingly.",
  "youthQuestion": "How can the Holy Spirit help you live for Jesus?",
  "familyQuestion": "What is one way our family can share God's love?",
  "familyActivity": "Pray for fresh strength to serve and witness for Christ."
 },
 {
  "theme": "Serving with kindness",
  "verseRef": "Galatians 6:10",
  "verseTemplate": "As we have therefore opportunity, let us do [[good]] unto all men",
  "story": "The servant girl and Naaman",
  "storyRef": "2 Kings 5:1-14",
  "summary": "A young servant girl told Naaman's family about God's prophet. Her words helped Naaman find healing.",
  "quiz": "Who told Naaman's household about the prophet?",
  "answer": "A young Israelite servant girl.",
  "kidsActivity": "Do a small act of kindness for someone today.",
  "youthRef": "Galatians 5:13",
  "devotional": "You do not need a title to make a difference. Serving people with kindness reflects Jesus' love.",
  "youthChallenge": "Look for a small practical need and help meet it.",
  "youthQuestion": "Why can small acts of service matter?",
  "familyQuestion": "Who in our community could use encouragement?",
  "familyActivity": "Choose a simple act of service to do together."
 },
 {
  "theme": "Standing for what is right",
  "verseRef": "Daniel 3:18",
  "verseTemplate": "We will not serve thy [[gods]], nor worship the golden image which thou hast set up.",
  "story": "The fiery furnace",
  "storyRef": "Daniel 3:13-28",
  "summary": "Shadrach, Meshach and Abednego refused to worship an idol. God stayed with them in the fiery furnace.",
  "quiz": "Why did the three men refuse to bow?",
  "answer": "They would worship God, not an idol.",
  "kidsActivity": "Write a promise to stand for what is right.",
  "youthRef": "Romans 12:2",
  "devotional": "Following Jesus can mean being different from the crowd. Let Scripture shape your convictions and treat others respectfully.",
  "youthChallenge": "Choose one Christlike response to peer pressure.",
  "youthQuestion": "What pressures can make it hard to stand for Jesus?",
  "familyQuestion": "How can we support each other in doing what is right?",
  "familyActivity": "Practice a respectful way to say no to a harmful choice."
 },
 {
  "theme": "Prayer as a daily habit",
  "verseRef": "1 Thessalonians 5:17",
  "verseTemplate": "Pray without [[ceasing]].",
  "story": "Daniel in the lions' den",
  "storyRef": "Daniel 6:10-23",
  "summary": "Daniel continued praying to God even when a law forbade it. God protected him in the lions' den.",
  "quiz": "What did Daniel continue doing each day?",
  "answer": "Praying to God.",
  "kidsActivity": "Make a list of three things to pray about.",
  "youthRef": "Philippians 4:6-7",
  "devotional": "Prayer is a relationship with God, not an emergency button. Bring thanks, concerns and requests to Him throughout the day.",
  "youthChallenge": "Choose a regular daily time to pray.",
  "youthQuestion": "What might distract you from praying?",
  "familyQuestion": "How can we make prayer part of our normal routine?",
  "familyActivity": "Start a family prayer list and pray for one person each day."
 },
 {
  "theme": "God gives second chances",
  "verseRef": "Psalm 86:5",
  "verseTemplate": "For thou, Lord, art good, and ready to [[forgive]]",
  "story": "Jonah learns obedience",
  "storyRef": "Jonah 1:1-17; 3:1-10",
  "summary": "Jonah ran away from God's instruction. God gave him another opportunity to go to Nineveh and preach.",
  "quiz": "Where did God tell Jonah to go?",
  "answer": "Nineveh.",
  "kidsActivity": "Draw a fish and write one way you can obey God.",
  "youthRef": "1 John 1:9",
  "devotional": "We all make wrong choices. Confession, repentance and God's forgiveness help us turn back to Him rather than hide our mistakes.",
  "youthChallenge": "Ask God for forgiveness and take a right step to make amends.",
  "youthQuestion": "Why can it be difficult to admit a mistake?",
  "familyQuestion": "How can we help each other make things right?",
  "familyActivity": "Talk about apologies and thank God for His mercy."
 },
 {
  "theme": "Doing God's will",
  "verseRef": "Esther 4:14",
  "verseTemplate": "And who knoweth whether thou art come to the kingdom for such a [[time]] as this?",
  "story": "Esther speaks up",
  "storyRef": "Esther 4:10-17; 7:1-6",
  "summary": "Esther risked her own safety to plead for her people. She asked the people to pray and fast before she acted.",
  "quiz": "What did Esther ask her people to do?",
  "answer": "Fast for her before she went to the king.",
  "kidsActivity": "Write a kind note supporting someone who needs help.",
  "youthRef": "Micah 6:8",
  "devotional": "God can use our opportunities to do what is just and compassionate. Speaking up for someone can be an act of faith.",
  "youthChallenge": "With a trusted adult's help, stand up for someone being treated unfairly.",
  "youthQuestion": "When can your voice help someone?",
  "familyQuestion": "How can we notice people who need support?",
  "familyActivity": "Pray for people experiencing injustice and choose a safe way to help."
 },
 {
  "theme": "Working together",
  "verseRef": "Ecclesiastes 4:9",
  "verseTemplate": "Two are better than [[one]]; because they have a good reward for their labour.",
  "story": "Nehemiah rebuilds the wall",
  "storyRef": "Nehemiah 2:17-18; 4:6; 6:15",
  "summary": "Nehemiah led the people in rebuilding Jerusalem's walls. They worked together despite opposition.",
  "quiz": "What did the people rebuild?",
  "answer": "Jerusalem's walls.",
  "kidsActivity": "Build something with blocks together with a friend.",
  "youthRef": "1 Corinthians 12:12-27",
  "devotional": "God gives believers different gifts so we can serve together. Every member contributes to the body of Christ.",
  "youthChallenge": "Use one ability to help your youth group or family.",
  "youthQuestion": "How do different talents strengthen a group?",
  "familyQuestion": "What strengths does each person bring to our family?",
  "familyActivity": "Complete a household task together and thank everyone for their part."
 },
 {
  "theme": "God knows my needs",
  "verseRef": "Philippians 4:19",
  "verseTemplate": "But my God shall supply all your [[need]] according to his riches in glory by Christ Jesus.",
  "story": "Jesus feeds the multitude",
  "storyRef": "John 6:1-13",
  "summary": "A boy had five loaves and two fish. Jesus gave thanks and fed the large crowd with plenty left over.",
  "quiz": "What food did the boy have?",
  "answer": "Five loaves and two fish.",
  "kidsActivity": "Share a snack with someone where appropriate.",
  "youthRef": "Mark 6:34-44",
  "devotional": "Jesus had compassion for the crowd. Bring what you have to Him and look for ways to share generously.",
  "youthChallenge": "Give time or supplies to someone in need.",
  "youthQuestion": "What can you offer God even if it seems small?",
  "familyQuestion": "How can we share what God has provided?",
  "familyActivity": "Collect an item for your church's food or care ministry if needed."
 },
 {
  "theme": "Peace in life's storms",
  "verseRef": "John 14:27",
  "verseTemplate": "Peace I leave with you, my [[peace]] I give unto you",
  "story": "Jesus calms the storm",
  "storyRef": "Mark 4:35-41",
  "summary": "Jesus and His disciples were in a boat during a storm. Jesus spoke, and the wind and sea became calm.",
  "quiz": "What did Jesus say to the sea?",
  "answer": "Peace, be still.",
  "kidsActivity": "Draw a stormy sea and a calm sea.",
  "youthRef": "Philippians 4:6-7",
  "devotional": "God's peace does not mean life is always easy. Bring your worries to Him and seek support when you need it.",
  "youthChallenge": "Pause, pray and talk to someone you trust about a worry.",
  "youthQuestion": "What helps you turn to God when life feels overwhelming?",
  "familyQuestion": "How can our home become a place of peace?",
  "familyActivity": "Pray about one concern and choose a peaceful way to support one another."
 },
 {
  "theme": "Loving our neighbors",
  "verseRef": "Matthew 22:39",
  "verseTemplate": "Thou shalt love thy [[neighbour]] as thyself.",
  "story": "The Good Samaritan",
  "storyRef": "Luke 10:25-37",
  "summary": "A man was hurt on the road. A Samaritan stopped to care for him when others passed by.",
  "quiz": "Who stopped to help the injured man?",
  "answer": "The Samaritan.",
  "kidsActivity": "Draw a picture of helping a neighbor.",
  "youthRef": "Luke 10:36-37",
  "devotional": "Jesus teaches us to show mercy across social boundaries. Love is more than a feeling; it becomes visible in action.",
  "youthChallenge": "Include someone who may feel left out.",
  "youthQuestion": "What groups or people are easy to overlook?",
  "familyQuestion": "Who could use our kindness this week?",
  "familyActivity": "Do a safe, practical act of kindness together."
 },
 {
  "theme": "God welcomes us home",
  "verseRef": "Luke 15:20",
  "verseTemplate": "His father saw him, and had [[compassion]]",
  "story": "The lost son",
  "storyRef": "Luke 15:11-24",
  "summary": "A son left home and wasted his inheritance. When he returned, his father welcomed him with compassion.",
  "quiz": "How did the father respond when his son returned?",
  "answer": "He welcomed him with love and compassion.",
  "kidsActivity": "Draw a picture of a welcoming home.",
  "youthRef": "Romans 5:8",
  "devotional": "God loves us even when we have failed. Through Christ, repentance leads us back to our heavenly Father.",
  "youthChallenge": "Take time to thank Jesus for His mercy.",
  "youthQuestion": "Why do people sometimes feel too ashamed to return to God?",
  "familyQuestion": "How do we show compassion after mistakes?",
  "familyActivity": "Share a story of mercy and pray for someone who feels far from God."
 },
 {
  "theme": "Faithfulness in small things",
  "verseRef": "Luke 16:10",
  "verseTemplate": "He that is faithful in that which is [[least]] is faithful also in much",
  "story": "The parable of the talents",
  "storyRef": "Matthew 25:14-30",
  "summary": "Jesus told a story about servants who were entrusted with their master's money. Two faithfully used what they received.",
  "quiz": "What did the two faithful servants do?",
  "answer": "They put what their master entrusted to them to work.",
  "kidsActivity": "List one talent God has given you.",
  "youthRef": "Colossians 3:23",
  "devotional": "Faithfulness includes ordinary responsibilities, even when nobody applauds. God cares how we use what He entrusts to us.",
  "youthChallenge": "Do a responsibility well without being reminded.",
  "youthQuestion": "What does faithfulness look like in your daily life?",
  "familyQuestion": "How can we use our abilities to serve God?",
  "familyActivity": "Choose one family responsibility and do it cheerfully together."
 },
 {
  "theme": "Treasuring God's Kingdom",
  "verseRef": "Matthew 6:21",
  "verseTemplate": "For where your treasure is, there will your [[heart]] be also.",
  "story": "The hidden treasure",
  "storyRef": "Matthew 13:44-46",
  "summary": "Jesus compared God's Kingdom to treasure and a valuable pearl worth more than anything else.",
  "quiz": "What did Jesus compare the Kingdom of heaven to?",
  "answer": "Hidden treasure and a pearl of great value.",
  "kidsActivity": "Make a treasure box with a Bible verse inside.",
  "youthRef": "Matthew 6:19-21, 33",
  "devotional": "The things we pursue reveal what our hearts value. Put your relationship with God above possessions, status and distractions.",
  "youthChallenge": "Set aside one distraction to spend time with God.",
  "youthQuestion": "What currently receives most of your attention?",
  "familyQuestion": "What do we want our family to value most?",
  "familyActivity": "Discuss how you spend time and choose one faith-building activity."
 },
 {
  "theme": "Jesus hears our prayers",
  "verseRef": "Matthew 7:7",
  "verseTemplate": "Ask, and it shall be given you; seek, and ye shall [[find]]",
  "story": "Jesus teaches prayer",
  "storyRef": "Luke 11:1-13",
  "summary": "Jesus taught His disciples to pray to the Father and encouraged them to keep asking, seeking and knocking.",
  "quiz": "Who did Jesus teach His disciples to pray to?",
  "answer": "Our heavenly Father.",
  "kidsActivity": "Write or draw a prayer of thanks and a request.",
  "youthRef": "Matthew 6:9-13",
  "devotional": "Prayer begins with God's glory and includes our needs, forgiveness and guidance. Trust His wisdom rather than treating prayer as a way to demand things.",
  "youthChallenge": "Pray using the Lord's Prayer as a guide.",
  "youthQuestion": "What part of the Lord's Prayer speaks to you today?",
  "familyQuestion": "How can we pray for each other's needs?",
  "familyActivity": "Take turns praying one simple sentence for each family member."
 },
 {
  "theme": "Kind words bring life",
  "verseRef": "Proverbs 15:1",
  "verseTemplate": "A soft answer turneth away [[wrath]]",
  "story": "Abigail brings peace",
  "storyRef": "1 Samuel 25:14-35",
  "summary": "Abigail acted wisely and spoke respectfully to David, helping prevent a violent conflict.",
  "quiz": "Who spoke wisely to David?",
  "answer": "Abigail.",
  "kidsActivity": "Practice saying something kind when you feel frustrated.",
  "youthRef": "Ephesians 4:29",
  "devotional": "Our words can build people up or tear them down. Pause before sending messages and choose words that honor Christ.",
  "youthChallenge": "Replace one hurtful or sarcastic remark with encouragement.",
  "youthQuestion": "How can you honor Jesus through your online words?",
  "familyQuestion": "What words make our family feel loved?",
  "familyActivity": "Spend a day intentionally speaking kind and encouraging words."
 },
 {
  "theme": "Jesus welcomes children",
  "verseRef": "Mark 10:14",
  "verseTemplate": "Suffer the little children to come unto me, and [[forbid]] them not",
  "story": "Jesus blesses the children",
  "storyRef": "Mark 10:13-16",
  "summary": "When people brought children to Jesus, He welcomed them, held them and blessed them.",
  "quiz": "Did Jesus welcome the children?",
  "answer": "Yes. He said not to keep them away.",
  "kidsActivity": "Draw yourself with Jesus and thank Him for His love.",
  "youthRef": "Mark 10:13-16",
  "devotional": "Jesus values young people and welcomes them. Your age does not make your relationship with God less important.",
  "youthChallenge": "Encourage a younger child or help a children's leader.",
  "youthQuestion": "How can you help someone feel they belong at church?",
  "familyQuestion": "How can our family welcome others?",
  "familyActivity": "Invite someone to church or encourage a family who is new."
 },
 {
  "theme": "Learning to worship",
  "verseRef": "Psalm 100:2",
  "verseTemplate": "Serve the LORD with [[gladness]]: come before his presence with singing.",
  "story": "Paul and Silas sing",
  "storyRef": "Acts 16:22-34",
  "summary": "Paul and Silas prayed and sang to God while imprisoned. Their faith opened an opportunity to share Jesus with the jailer.",
  "quiz": "What did Paul and Silas do at midnight?",
  "answer": "They prayed and sang praises to God.",
  "kidsActivity": "Sing a favorite worship song with your family.",
  "youthRef": "Colossians 3:16-17",
  "devotional": "Worship is more than music; it is an attitude of gratitude and devotion to Jesus. We can worship in good times and difficult ones.",
  "youthChallenge": "Choose a worship song and reflect on its message.",
  "youthQuestion": "How can worship affect your attitude in hard times?",
  "familyQuestion": "What are different ways we can worship together?",
  "familyActivity": "Sing or read a Psalm together and give thanks to God."
 },
 {
  "theme": "Living with integrity",
  "verseRef": "Proverbs 10:9",
  "verseTemplate": "He that walketh [[uprightly]] walketh surely",
  "story": "Joseph makes a right choice",
  "storyRef": "Genesis 39:7-23",
  "summary": "Joseph refused to do wrong even when pressured. God stayed with him even when he was treated unfairly.",
  "quiz": "Did Joseph choose to obey God or give in to temptation?",
  "answer": "He chose to obey God.",
  "kidsActivity": "Write one example of an honest choice.",
  "youthRef": "1 Peter 2:12",
  "devotional": "Integrity means choosing what is right whether or not anyone sees. God values honesty in school, friendships and online life.",
  "youthChallenge": "Be honest in one situation where it might be easier to hide the truth.",
  "youthQuestion": "How do you handle pressure to compromise your values?",
  "familyQuestion": "How can we make honesty easier in our home?",
  "familyActivity": "Discuss a situation where telling the truth takes courage."
 },
 {
  "theme": "Generosity from the heart",
  "verseRef": "2 Corinthians 9:7",
  "verseTemplate": "God loveth a cheerful [[giver]].",
  "story": "The widow's offering",
  "storyRef": "Mark 12:41-44",
  "summary": "Jesus noticed a widow who gave two small coins. He saw her heart rather than the amount she gave.",
  "quiz": "How many small coins did the widow give?",
  "answer": "Two.",
  "kidsActivity": "Find a way to give time or help to someone.",
  "youthRef": "2 Corinthians 9:6-8",
  "devotional": "Generosity is not measured by impressing people. God desires cheerful giving according to what we have, including our time and kindness.",
  "youthChallenge": "Give a practical gift or act of service without seeking attention.",
  "youthQuestion": "Why does the attitude behind giving matter?",
  "familyQuestion": "What can our family generously share?",
  "familyActivity": "Choose a safe, affordable way to bless someone with time or resources."
 },
 {
  "theme": "Growing through God's Word",
  "verseRef": "Matthew 4:4",
  "verseTemplate": "Man shall not live by bread alone, but by every [[word]] that proceedeth out of the mouth of God.",
  "story": "The sower and the seeds",
  "storyRef": "Matthew 13:1-9, 18-23",
  "summary": "Jesus told of seed falling on different kinds of ground. The good soil received the seed and produced a crop.",
  "quiz": "What kind of soil produced a crop?",
  "answer": "Good soil.",
  "kidsActivity": "Plant a seed or draw one growing.",
  "youthRef": "James 1:22-25",
  "devotional": "Knowing Scripture is only a beginning. Let its truth take root through obedience, reflection and consistent practice.",
  "youthChallenge": "Read one passage and apply it to a choice this week.",
  "youthQuestion": "What distractions can keep God's Word from taking root?",
  "familyQuestion": "How can we grow together as learners of the Bible?",
  "familyActivity": "Read the parable and discuss one way to practice God's Word."
 },
 {
  "theme": "Humility in service",
  "verseRef": "Mark 10:45",
  "verseTemplate": "For even the Son of man came not to be ministered unto, but to [[minister]]",
  "story": "Jesus washes the disciples' feet",
  "storyRef": "John 13:1-17",
  "summary": "Jesus took the place of a servant and washed His disciples' feet, showing them how to serve one another.",
  "quiz": "What surprising act did Jesus do?",
  "answer": "He washed His disciples' feet.",
  "kidsActivity": "Help with a job that is usually done by someone else.",
  "youthRef": "Philippians 2:3-5",
  "devotional": "True spiritual leadership follows Jesus' example of humility. Serving others is valuable even when it does not attract attention.",
  "youthChallenge": "Do one unrecognized task for someone.",
  "youthQuestion": "Why is serving without recognition sometimes difficult?",
  "familyQuestion": "Which everyday tasks are opportunities to serve?",
  "familyActivity": "Each person secretly does a helpful act for another family member."
 },
 {
  "theme": "Compassion for the overlooked",
  "verseRef": "Colossians 3:12",
  "verseTemplate": "Put on therefore, as the elect of God, holy and beloved, bowels of mercies, [[kindness]]",
  "story": "Jesus and Bartimaeus",
  "storyRef": "Mark 10:46-52",
  "summary": "A blind man called Bartimaeus cried out to Jesus. When others tried to silence him, Jesus stopped and listened.",
  "quiz": "What did Bartimaeus ask Jesus for?",
  "answer": "To receive his sight.",
  "kidsActivity": "Practice paying attention when someone needs to talk.",
  "youthRef": "Colossians 3:12-14",
  "devotional": "Jesus noticed people who were overlooked. Compassion includes listening carefully and treating each person with dignity.",
  "youthChallenge": "Include someone who is often left out.",
  "youthQuestion": "Who might feel unseen in your school or church?",
  "familyQuestion": "How can we make people feel welcomed?",
  "familyActivity": "Choose one person to encourage as a family."
 },
 {
  "theme": "Faith that reaches others",
  "verseRef": "Matthew 5:16",
  "verseTemplate": "Let your [[light]] so shine before men",
  "story": "Friends bring a man to Jesus",
  "storyRef": "Mark 2:1-12",
  "summary": "Four friends carried a man who could not walk and lowered him through a roof so he could be near Jesus.",
  "quiz": "How did the friends get the man to Jesus?",
  "answer": "They lowered him through the roof.",
  "kidsActivity": "Draw four friends helping someone.",
  "youthRef": "Galatians 6:2",
  "devotional": "Faith can be expressed by carrying one another's burdens. We cannot solve every problem, but we can offer encouragement and seek helpful support.",
  "youthChallenge": "Check on a friend and offer practical help if you can.",
  "youthQuestion": "What makes it difficult to ask for help?",
  "familyQuestion": "How can we share burdens without judging others?",
  "familyActivity": "Pray for a person facing hardship and offer an appropriate act of care."
 },
 {
  "theme": "Honoring God with choices",
  "verseRef": "Romans 12:2",
  "verseTemplate": "Be not conformed to this world: but be ye transformed by the renewing of your [[mind]]",
  "story": "Daniel chooses faithfulness",
  "storyRef": "Daniel 1:8-17",
  "summary": "Daniel decided to honor God despite pressure in Babylon. He and his friends asked respectfully for a different arrangement.",
  "quiz": "What did Daniel decide in his heart?",
  "answer": "Not to defile himself.",
  "kidsActivity": "Draw a stop sign reminding you to think before choosing.",
  "youthRef": "Romans 12:1-2",
  "devotional": "Faithfulness involves how we think, speak and act. Instead of copying every trend, let God's truth guide your choices.",
  "youthChallenge": "Evaluate one habit in light of Scripture.",
  "youthQuestion": "How can you make wise choices when your peers disagree?",
  "familyQuestion": "How do we encourage godly choices at home?",
  "familyActivity": "Discuss one family habit that can better reflect your faith."
 },
 {
  "theme": "Growing the fruit of the Spirit",
  "verseRef": "Galatians 5:22",
  "verseTemplate": "But the fruit of the Spirit is [[love]], joy, peace, longsuffering, gentleness, goodness, faith",
  "story": "Jesus is the vine",
  "storyRef": "John 15:1-8",
  "summary": "Jesus called Himself the true vine. Staying close to Him helps His followers bear spiritual fruit.",
  "quiz": "What did Jesus call Himself?",
  "answer": "The true vine.",
  "kidsActivity": "Draw a vine with grapes labeled with the fruit of the Spirit.",
  "youthRef": "Galatians 5:22-23",
  "devotional": "The Holy Spirit develops Christlike character as we walk with God. Look for growth in love, patience, gentleness and self-control.",
  "youthChallenge": "Ask the Spirit to help you practice one fruit this week.",
  "youthQuestion": "Which fruit of the Spirit is hardest for you right now?",
  "familyQuestion": "How can we encourage spiritual growth without judging others?",
  "familyActivity": "Choose one fruit to practice intentionally this week."
 },
 {
  "theme": "Sharing the good news",
  "verseRef": "Matthew 28:19",
  "verseTemplate": "Go ye therefore, and [[teach]] all nations",
  "story": "Philip and the Ethiopian official",
  "storyRef": "Acts 8:26-39",
  "summary": "Philip obeyed the Spirit's direction, explained Scripture to an Ethiopian official and told him about Jesus.",
  "quiz": "Who explained the Scripture to the official?",
  "answer": "Philip.",
  "kidsActivity": "Make a simple card telling someone Jesus loves them.",
  "youthRef": "1 Peter 3:15",
  "devotional": "Sharing faith means explaining our hope with gentleness and respect. Listen to people's questions and point them toward Jesus.",
  "youthChallenge": "Practice explaining why you follow Jesus in a few sentences.",
  "youthQuestion": "What would you say if someone asked why you believe?",
  "familyQuestion": "How can our family share the good news kindly?",
  "familyActivity": "Pray for someone and consider a thoughtful invitation to church."
 },
 {
  "theme": "Encouraging one another",
  "verseRef": "Hebrews 10:24",
  "verseTemplate": "And let us consider one another to provoke unto [[love]] and to good works",
  "story": "Barnabas encourages Saul",
  "storyRef": "Acts 9:26-28",
  "summary": "When believers were afraid of Saul, Barnabas welcomed him and explained how he had met the Lord.",
  "quiz": "Who spoke up for Saul?",
  "answer": "Barnabas.",
  "kidsActivity": "Make an encouragement note for someone.",
  "youthRef": "1 Thessalonians 5:11",
  "devotional": "Encouragement helps people keep growing. Use your influence to build others up rather than comparing or competing.",
  "youthChallenge": "Give three people sincere encouragement this week.",
  "youthQuestion": "What kind of encouragement helps you keep going?",
  "familyQuestion": "Who in our church could use some encouragement?",
  "familyActivity": "Write a thank-you note to a teacher, leader or volunteer."
 },
 {
  "theme": "Thankfulness in every season",
  "verseRef": "Psalm 107:1",
  "verseTemplate": "O give thanks unto the LORD, for he is [[good]]: for his mercy endureth for ever.",
  "story": "The ten lepers",
  "storyRef": "Luke 17:11-19",
  "summary": "Jesus healed ten men with leprosy, but only one returned to thank Him.",
  "quiz": "How many returned to thank Jesus?",
  "answer": "One.",
  "kidsActivity": "Draw ten hearts and circle the one that returned.",
  "youthRef": "Colossians 3:15-17",
  "devotional": "Gratitude helps us recognize God's goodness rather than focusing only on what is missing. We can give thanks even while acknowledging difficult feelings.",
  "youthChallenge": "Thank someone who has helped you recently.",
  "youthQuestion": "Why do we sometimes forget to express thanks?",
  "familyQuestion": "What are three blessings we can name today?",
  "familyActivity": "Make a family gratitude list and thank God for each blessing."
 },
 {
  "theme": "Caring for God's people",
  "verseRef": "Matthew 25:40",
  "verseTemplate": "Inasmuch as ye have done it unto one of the least of these my brethren, ye have done it unto [[me]].",
  "story": "Tabitha serves others",
  "storyRef": "Acts 9:36-42",
  "summary": "Tabitha was known for her good works and helping people in need. Her community remembered her kindness.",
  "quiz": "What was Tabitha known for?",
  "answer": "Good works and acts of kindness.",
  "kidsActivity": "Create a cheerful card for someone who is sick or lonely.",
  "youthRef": "Matthew 25:35-40",
  "devotional": "Serving vulnerable people is an important expression of faith. Treat others with dignity and use safe, respectful ways to help.",
  "youthChallenge": "Ask your church care ministry how you can help.",
  "youthQuestion": "What needs might people around us have?",
  "familyQuestion": "How can we help people who cannot easily come to church?",
  "familyActivity": "Make cards or participate in a supervised church care ministry project."
 },
 {
  "theme": "Hope in God's promises",
  "verseRef": "Isaiah 40:31",
  "verseTemplate": "But they that wait upon the LORD shall renew their [[strength]]",
  "story": "Simeon and Anna",
  "storyRef": "Luke 2:25-38",
  "summary": "Simeon and Anna waited faithfully for God's promised Savior. When they saw Jesus, they praised God.",
  "quiz": "Who recognized Jesus in the temple?",
  "answer": "Simeon and Anna.",
  "kidsActivity": "Draw a candle reminding you of the hope Jesus brings.",
  "youthRef": "Romans 15:13",
  "devotional": "Waiting is difficult, especially when the outcome is uncertain. God remains faithful, and the Holy Spirit helps us grow in hope.",
  "youthChallenge": "Pray for someone who is waiting for an answer.",
  "youthQuestion": "How do God's promises encourage you while you wait?",
  "familyQuestion": "Where does our family need renewed hope?",
  "familyActivity": "Read Romans 15:13 and pray for hope and strength."
 },
 {
  "theme": "God keeps His Word",
  "verseRef": "Luke 1:37",
  "verseTemplate": "For with God nothing shall be [[impossible]].",
  "story": "The angel visits Mary",
  "storyRef": "Luke 1:26-38",
  "summary": "Gabriel told Mary she would give birth to Jesus. Mary trusted God and accepted His call.",
  "quiz": "What was the angel's name?",
  "answer": "Gabriel.",
  "kidsActivity": "Draw an angel and write Jesus' name.",
  "youthRef": "Luke 1:38",
  "devotional": "Mary's response shows trust and humble obedience. Even when we cannot understand everything, we can respond faithfully to God's Word.",
  "youthChallenge": "Ask God to help you obey Him in a specific area.",
  "youthQuestion": "What does it mean to trust God's Word when you are unsure?",
  "familyQuestion": "What promise or truth about God encourages us?",
  "familyActivity": "Read Mary's response together and pray for faithful hearts."
 },
 {
  "theme": "The gift of a Savior",
  "verseRef": "Matthew 1:21",
  "verseTemplate": "Thou shalt call his name [[JESUS]]: for he shall save his people from their sins.",
  "story": "Jesus is born",
  "storyRef": "Luke 2:1-20",
  "summary": "Mary gave birth to Jesus in Bethlehem. Angels announced the good news to shepherds, who went to see Him.",
  "quiz": "Where was Jesus laid after His birth?",
  "answer": "In a manger.",
  "kidsActivity": "Make a manger picture and thank God for Jesus.",
  "youthRef": "John 3:16",
  "devotional": "Christmas reminds us that God loved the world and sent His Son so that people who believe in Him may have everlasting life.",
  "youthChallenge": "Tell someone the real reason we celebrate Christmas.",
  "youthQuestion": "How does God's gift of Jesus change our understanding of love?",
  "familyQuestion": "How can we keep Jesus at the center of Christmas?",
  "familyActivity": "Read Luke 2 together, pray and show love to another person."
 },
 {
  "theme": "Finishing strong and looking ahead",
  "verseRef": "Philippians 1:6",
  "verseTemplate": "He which hath begun a good work in you will [[perform]] it until the day of Jesus Christ",
  "story": "Jesus promises to be with us",
  "storyRef": "Matthew 28:16-20",
  "summary": "After His resurrection, Jesus told His followers to make disciples and promised to be with them always.",
  "quiz": "What did Jesus promise His disciples?",
  "answer": "He would be with them always.",
  "kidsActivity": "Draw a calendar and write one way to follow Jesus next year.",
  "youthRef": "Philippians 3:13-14",
  "devotional": "Our faith journey continues. Reflect on what God taught you, thank Him for growth and keep pursuing Christ with hope.",
  "youthChallenge": "Choose one spiritual habit to continue into the new year.",
  "youthQuestion": "How has your faith grown this year?",
  "familyQuestion": "What would we like to grow in together next year?",
  "familyActivity": "Share one thing you learned about God and choose a family faith goal."
 }
];

  const START = Date.UTC(2027, 0, 3);
  const WEEK = 7 * 24 * 60 * 60 * 1000;
  const timeZone = 'America/Kentucky/Louisville';
  const localDateFormat = new Intl.DateTimeFormat('en-US', {
    timeZone, year: 'numeric', month: 'numeric', day: 'numeric'
  });
  const sundayFormat = new Intl.DateTimeFormat('en-US', {
    timeZone: 'UTC', weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });

  function localDay(now) {
    const parts = Object.fromEntries(localDateFormat.formatToParts(now)
      .filter(p => p.type !== 'literal').map(p => [p.type, Number(p.value)]));
    return Date.UTC(parts.year, parts.month - 1, parts.day);
  }

  function lessonFor(now) {
    const raw = Math.floor((localDay(now) - START) / WEEK);
    const index = Math.max(0, Math.min(lessons.length - 1, raw));
    const date = sundayFormat.format(new Date(START + index * WEEK));
    const phase = raw < 0 ? 'preview' : raw >= lessons.length ? 'final' : 'current';
    const label = phase === 'preview' ? 'Preview for ' + date
      : phase === 'final' ? 'Final 2027 lesson · ' + date : 'Week of ' + date;
    return {index, date, phase, label, lesson: lessons[index]};
  }

  const make = (tag, text, className) => {
    const el = document.createElement(tag);
    if (text !== undefined) el.textContent = text;
    if (className) el.className = className;
    return el;
  };

  function labeled(label, text) {
    const p = make('p');
    p.append(make('strong', label + ': '), document.createTextNode(text));
    return p;
  }

  function list(items) {
    const ul = make('ul');
    items.forEach(item => ul.append(make('li', item)));
    return ul;
  }

  function reveal(label, content) {
    const details = make('details');
    details.append(make('summary', label), ...content);
    return details;
  }

  function link(label, href) {
    const a = make('a', label, 'button secondary');
    a.href = href;
    return a;
  }

  let displayedKey = '';
  function update(now = new Date()) {
    const active = lessonFor(now);
    const key = active.index + ':' + active.phase;
    if (displayedKey === key) return;
    const l = active.lesson;
    const scripture = document.getElementById('scripture');
    const featuredTitle = document.getElementById('featured-title');
    const kidPanels = document.querySelectorAll('#children .resources .panel');
    const youthPanels = document.querySelectorAll('#youth .resources .panel');
    const familyPanel = document.querySelector('#families .resources .panel');

    // Only update the intended lesson cards. If the site's design changes,
    // keep the original content rather than disturbing the rest of the page.
    if (!scripture || !featuredTitle || kidPanels.length < 2 ||
        youthPanels.length < 2 || !familyPanel) {
      console.warn('Weekly ministry content could not find its intended cards.');
      return;
    }

    // Shared weekly theme and date.
    let caption = document.getElementById('weekly-lesson-caption');
    if (!caption) {
      caption = make('p');
      caption.id = 'weekly-lesson-caption';
      featuredTitle.insertAdjacentElement('afterend', caption);
    }
    caption.textContent = active.label + ' · ' + l.theme;

    // KJV memory verse and interactive fill-in-the-blank challenge.
    const blank = l.verseTemplate.match(/\[\[(.*?)\]\]/);
    const answer = blank[1];
    const verse = l.verseTemplate.replace(/\[\[(.*?)\]\]/g, '$1');
    const puzzle = l.verseTemplate.replace(/\[\[(.*?)\]\]/g, '_____');
    scripture.replaceChildren(
      make('h3', 'Scripture Memory Challenge'),
      make('blockquote', '“' + verse + '”'),
      make('p', l.verseRef + ' (KJV, verse or excerpt)', 'reference'),
      make('p', 'Read it aloud three times, then try saying it from memory.'),
      reveal('Test your memory', [
        make('p', 'Fill in the blank: “' + puzzle + '”'),
        reveal('Show answer', [make('p', answer)])
      ])
    );

    // Children's activity and Bible story.
    kidPanels[0].replaceChildren(
      make('h3', 'Bible story: ' + l.story),
      make('p', l.summary),
      labeled('Read together', l.storyRef),
      labeled('Remember', l.theme + '.')
    );
    kidPanels[1].replaceChildren(
      make('h3', 'Quick Bible quiz'),
      make('p', l.quiz),
      reveal('Reveal the answer', [make('p', l.answer + ' Read ' + l.storyRef + '.')]),
      labeled('Try this', l.kidsActivity)
    );

    // Youth devotional and reflection.
    youthPanels[0].replaceChildren(
      make('h3', 'Devotional: ' + l.theme),
      labeled('Read', l.youthRef),
      make('p', l.devotional),
      labeled('Challenge', l.youthChallenge)
    );
    youthPanels[1].replaceChildren(
      make('h3', 'Let’s talk about faith'),
      make('p', 'Discuss these questions with your youth leader, a parent or a trusted adult.'),
      list([l.youthQuestion, l.familyQuestion, 'What is one practical way to live out this week’s lesson?'])
    );

    // Family discussion and a simple faith activity.
    // The second family card, Bible Reading Journey, stays unchanged.
    familyPanel.replaceChildren(
      make('h3', 'Family faith time'),
      make('p', 'Set aside a few minutes this week to grow together as a family.'),
      list([
        'Read ' + l.storyRef + ' together.',
        'Discuss: ' + l.familyQuestion,
        'Discuss: ' + l.youthQuestion,
        l.familyActivity,
        'Pray together and practice this week’s memory verse.'
      ]),
      link('Practice the memory verse', '#scripture')
    );
    displayedKey = key;
  }

  function begin() {
    update();
    // A page already open at midnight gets the new content within a minute.
    window.setInterval(() => update(), 60000);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden) update();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', begin, {once: true});
  } else {
    begin();
  }
})();
