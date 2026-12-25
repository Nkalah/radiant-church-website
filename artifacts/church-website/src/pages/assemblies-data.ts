export interface Leader {
  name: string;
  position: string;
  bio: string;
  photo: string;
  presentation?: "banner";
}

export interface ServiceTime {
  day: string;
  name: string;
  time: string;
}

export interface Ministry {
  name: string;
  description: string;
  icon: string;
}

export interface AssemblyMapLocation {
  state:
    | "Andhra Pradesh"
    | "Chhattisgarh"
    | "Gujarat"
    | "Haryana"
    | "Punjab"
    | "Uttar Pradesh";
  city: string;
  x: number;
  y: number;
}

export interface Assembly {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  description: string;
  story?: string;
  location: string;
  mapLocation: AssemblyMapLocation;
  address: string;
  phone: string;
  email: string;
  established: string;
  heroImage: string;
  cardImage: string;
  leaders: Leader[];
  serviceTimes: ServiceTime[];
  ministries: Ministry[];
  gallery: string[];
}

export const assemblies: Assembly[] = [
  {
    id: "2",
    slug: "shiloh",
    name: "Shiloh Assembly",
    tagline: "Where God's Presence Dwells",
    description: "A house of prayer and worship where believers encounter the tangible presence of God and lives are transformed.",
    story:
      "Established on 29 December 2024, Shiloh Assembly holds a significant place as the mother assembly of AFM in India. Built on a commitment to excellence, the assembly is devoted to the mission of soul-winning and discipleship, seeking to reach people with the Gospel of Jesus Christ and nurture believers in their spiritual journey.\n\nOver the years, the assembly has been served by successive leaders, beginning with Rev. Jecheche, followed by Minister Nkala, and currently under the leadership of Minister Abide Chiwara. Through Sunday worship services, Bible studies, prayer meetings, youth fellowships and community outreach, Shiloh Assembly provides a place of worship, spiritual growth and fellowship for people of all ages and backgrounds.",
    location: "Jalandhar, Punjab",
    mapLocation: { state: "Punjab", city: "Jalandhar", x: 29, y: 21.5 },
    address: "Shiloh auditorium near Pizza world basement, Jalandhar, Punjab 144001",
    phone: "+91 98765 43211",
    email: "shiloh@afmindia.org",
    established: "29 December 2024",
    heroImage: "/shiloh01.jpg",
    cardImage: "/shiloh02.jpg",
    leaders: [
       {
        name: "Minister Abide",
        position: "Preceeding Minister",
        bio: "Minster  has served the Lord faithfully for some months, leading with a heart for evangelism and discipleship.",
        photo: "/images/miniabidebanner.jpeg",
        presentation: "banner",
      },
       {
        name: "Minister Tine",
        position: "State Minister",
        bio: "Minster  has served the Lord faithfully for some months, leading with a heart for evangelism and discipleship.",
        photo: "/images/minitinebanner.jpeg",
        presentation: "banner",
      },
    ],
    serviceTimes: [
      { day: "Sunday", name: "Morning Worship", time: "10:00 AM" },
      { day: "Wednesday", name: "Prayer Meeting", time: "18:30 AM" },
      { day: "Friday", name: "Bible Study", time: "18:30 PM" },
      { day: "Saturday", name: "Praise and worship", time: "15:00 PM" },
    ],
    ministries: [
      { name: "Youth Ministry", description: "Igniting passion for God in the hearts of young people.", icon: "Users" },
      { name: "Women's Fellowship", description: "A sisterhood rooted in prayer and the Word.", icon: "Heart" },
      { name: "Men's Fellowship", description: "Iron sharpening iron for the Kingdom.", icon: "Shield" },
      { name: "Praise Team", description: "Ministering through song and worship.", icon: "Music" },
      { name: "Evangelism Team", description: "Reaching the lost with the message of salvation.", icon: "Globe" },
    ],
    gallery: [
      "/shiloh06.jpg",
      "/shiloh03.jpg",
      "/shiloh05.jpg",
      "/shiloh04.jpg",
    ],
  },
  
  {
    id: "1",
    slug: "philadelphia",
    name: "Philadelphia Assembly",
    tagline: "The Church of Brotherly Love",
    description: "A vibrant community of believers committed to worship, fellowship, and spreading the love of Christ throughout the region.",
    story:
      "Established on 31 August 2025, Philadelphia Assembly holds a special place as the second assembly of AFM in India. It is particularly recognised for its Music Ministry, carrying forward the praise and worship sound of AFM and using music as a powerful expression of worship and a means of drawing people closer to God.\n\nGuided by the mission of soul-winning and discipleship, the assembly is committed to sharing the Gospel of Jesus Christ and nurturing believers in their walk of faith. Having been served by successive leaders, beginning with Minister Shekiana, followed by Rev. Jecheche, and currently under the leadership of Minister Bertha, Philadelphia Assembly continues to build a Christ-centred community. Through Sunday worship services, Bible studies, prayer meetings, youth fellowships and outreach programmes, it welcomes individuals and families from all walks of life to grow in faith, worship and fellowship.",
    location: "Dehli, Haryana",
    mapLocation: { state: "Haryana", city: "Palwal", x: 34, y: 31 },
    address: "Philadelphia Auditorium , Annuparna dhaba, palwal",
    phone: "+91 8059846797",
    email: "philadelphia@afmindia.org",
    established: "31 August 2025",
    heroImage: "/phila02.jpg",
    cardImage: "/phila01.jpg",
    leaders: [
      {
        name: "Minister Bertha",
        position: "Preceeding Minister",
        bio: "Minster  has served the Lord faithfully for sometime, leading with a heart for evangelism and discipleship.",
        photo: "/images/miniberthabanner.jpeg",
        presentation: "banner",
      },
      
    ],
    serviceTimes: [
      { day: "Sunday", name: "Morning Worship", time: "10:00 AM" },
      { day: "Wednesday", name: "Midweek Service", time: "18:00 PM" },
      { day: "Friday", name: "Bible Study", time: "18:30 PM" },
      { day: "Saturday", name: "Praise n Worship", time: "14:00 PM" },
    ],
    ministries: [
      { name: "Women's Fellowship", description: "Empowering women to walk boldly in their calling.", icon: "Heart" },
      { name: "Men's Fellowship", description: "Building men of integrity, faith, and purpose.", icon: "Shield" },
      { name: "Choir", description: "Leading the congregation in Spirit-filled worship.", icon: "Music" },
      { name: "Evangelism Team", description: "Taking the Gospel beyond the four walls of the church.", icon: "Globe" },
    ],
    gallery: [
      "/phila04.jpg",
      "/phila03.jpg",
      "/phila02.jpg",
      "/phila01.jpg",
    ],
  },
  {
    id: "3",
    slug: "peniel",
    name: "Peniel Assembly",
    tagline: "Face to Face with God",
    description: "Named after the place where Jacob wrestled with God, Peniel Assembly is a community that pursues God with wholehearted devotion.",
    story:
      "Established on 22 November 2025, Peniel Assembly is the third assembly of AFM in India. Rooted in a commitment to excellence and Kingdom service, the assembly seeks to uphold high standards in worship, ministry and Christian living while inspiring believers to serve God faithfully and wholeheartedly. It is committed to cultivating a community of believers who pursue excellence in all they do and dedicate their gifts, talents and lives to the advancement of God's Kingdom.\n\nDriven by the shared mission of soul-winning and discipleship, Peniel Assembly is dedicated to proclaiming the Gospel of Jesus Christ and nurturing believers in their spiritual journey. The assembly has been served by successive leaders, beginning with Minister Praise, followed by Minister Shekaina, and is currently led by Minister Nathaniel Bunhu as the Presiding Minister, alongside Minister Isaac Mambara as Associate Minister.\n\nThrough Sunday worship services, Bible studies, prayer meetings, youth fellowships and community outreach, Peniel Assembly provides opportunities for people of all ages and backgrounds to worship, grow spiritually and participate in meaningful service to God and His Kingdom.",
    location: " Punjab , Jalandar Rama Mandi 144001",
    mapLocation: { state: "Punjab", city: "Rama Mandi, Jalandhar", x: 29, y: 21.5 },
    address: "Peneil Auditorium near amarpalace , Punjab 143001",
    phone: "+263 7746 12846",
    email: "peniel@afmindia.org",
    established: "22 November 2025",
    heroImage: "/peniel1.9.jpg",
    cardImage: "/peniel2.0.jpg",
    leaders: [
      {
       
        name: "Minister Bertha",
        position: "Preceeding Minister",
        bio: "MInister Nathaniel is an anointed teacher of the Word with a passion for seeing every believer grow to spiritual maturity.",
        photo: "/images/mininathbanner.jpeg",
        presentation: "banner",
    
      },
      {
       
        name: "Minister Bertha",
        position: "Preceeding Minister",
        bio: "MInister Nathaniel is an anointed teacher of the Word with a passion for seeing every believer grow to spiritual maturity.",
        photo: "/images/miniisaacbanner.jpeg",
        presentation: "banner",
    
      },
    ],
    serviceTimes: [
      { day: "Sunday", name: "Morning Worship", time: "10:00 AM" },
      { day: "Wednesday", name: "Midweek Service", time: "18:30 PM" },
      { day: "Friday", name: "Prayer & Worship", time: "18:30 PM" },
      { day: "Saturday", name: "Youth Fellowship", time: "18:00 PM" },
    ],
    ministries: [
      { name: "Youth Ministry", description: "Transforming young lives through the power of the Gospel.", icon: "Users" },
      { name: "Women's Fellowship", description: "Women walking in grace, truth, and purpose.", icon: "Heart" },
      { name: "Men's Fellowship", description: "Men anchored in faith and servant leadership.", icon: "Shield" },
      { name: "Praise Team", description: "Exalting the name of Jesus through anointed music.", icon: "Music" },
      { name: "Evangelism Team", description: "Going into every corner with the Good News.", icon: "Globe" },
    ],
    gallery: [
      "/peniel1.3.jpg",
      "/peniel1.4.jpg",
      "/peniel1.5.jpg",
      "/peniel1.6.jpg",
    ],
  },
  {
    id: "5",
    slug: "rehoboth",
    name: "Rehoboth Assembly",
    tagline: "God Has Made Room for Us",
    description: "Rehoboth — meaning 'broad places' — is an assembly where God continues to expand His work and make room for every soul to encounter Him.",
    story:
      "Established on 15 February 2026, Rehoboth Assembly holds the distinction of being the fourth assembly of AFM in India. Built on the foundation of Christian unity, the assembly seeks to foster a strong community of believers who worship together, grow in faith and stand together in their commitment to Christ.\n\nDriven by the shared mission of soul-winning and discipleship, Rehoboth Assembly is dedicated to spreading the Gospel of Jesus Christ and nurturing believers in their spiritual walk. The assembly has been served by successive leaders, beginning with Minister Praise and currently under the leadership of Minister Nyashadzaishe.\n\nThrough Sunday worship services, Bible studies, prayer meetings, youth fellowships and community outreach, Rehoboth Assembly provides a welcoming environment for individuals and families of all ages and backgrounds to experience God's love, grow spiritually and live in unity as one body in Christ.",
    location: "Chandighar, Punjab",
    mapLocation: { state: "Punjab", city:"Chandighar", x: 26.5, y: 25 },
    address: "Kharar, Luxe lights, Chandighar Punjab ",
    phone: "+91 98765 43214",
    email: "rehoboth@afmindia.org",
    established: "15 Febrauary 2026",
    heroImage: "/reho08.jpg",
    cardImage: "/reho2.jpg",
    leaders: [
      {
      
        name: "Minister Nyahsadzashe Chibwe",
        position: "Preceeding Minister",
        bio: "Minister Nyasha is a passionate evangelist who believes God wants to pour out His Spirit on all flesh in this generation.",
        photo: "/images/mininyashabanner.jpeg",
        presentation: "banner",
    

        
      },
    ],
    serviceTimes: [
      { day: "Sunday", name: "Morning Worship", time: "10:00 AM" },
      { day: "Tuesday", name: "Prayer Meeting", time: "18:00 AM" },
      { day: "Friday", name: "Bible Study", time: "18:30 PM" },
      { day: "Saturday", name: "Youth Fellowship", time: "17:00 PM" },
    ],
    ministries: [
      { name: "Youth Ministry", description: "Youth ablaze with the fire of the Holy Spirit.", icon: "Users" },
      { name: "Women's Fellowship", description: "Women of faith lifting one another higher.", icon: "Heart" },
      { name: "Men's Fellowship", description: "Men rooted in the Word and active in service.", icon: "Shield" },
      { name: "Praise Team", description: "Music that glorifies God and stirs the Spirit.", icon: "Music" },
      { name: "Evangelism Team", description: "Fulfilling the Great Commission one soul at a time.", icon: "Globe" },
    ],
    gallery: [
      "/reho01.jpg",
      "/reho07.jpg",
      "/reho05.jpg",
      "/reho02.jpg",
    ],
  },
  {
    id: "4",
    slug: "koinonia",
    name: "Koinonia Assembly",
    tagline: "Fellowship in the Spirit",
    description: "Koinonia means fellowship — and at the heart of this assembly is a deep, authentic community built on love, prayer, and the Word.",
    story:
      "Established on 1 March 2026, Koinonia Assembly is the fifth assembly of AFM in India. Rooted in the values of fellowship, unity and togetherness, the assembly seeks to build a vibrant community of believers who grow together in faith, share in the love of Christ and strengthen one another as members of the body of Christ. Its name reflects the spirit of Christian fellowship and communion that lies at the heart of its identity.\n\nDriven by the common mission of soul-winning and discipleship, Koinonia Assembly seeks to spread the Gospel of Jesus Christ and nurture believers into spiritually mature and devoted followers of Christ. The assembly has been served by successive leaders, beginning with Minister Peter Chokurongerwa, and is currently led by Minister Faith, with Minister Kayla serving as Associate Minister.\n\nThrough Sunday worship services, Bible studies, prayer meetings, youth fellowships and community outreach, Koinonia Assembly provides opportunities for individuals and families of all ages to grow in faith, experience genuine fellowship and build lasting relationships in Christ.",
    location: "Delhi, Greater Noida, Uttar Pradesh",
    mapLocation: { state: "Uttar Pradesh", city: "Greater Noida", x: 34.406, y: 30.044 },
    address: "Supertech Golf Country, Greater Noida, Uttar Pradesh 201308",
    phone: "+263 78099 1610",
    email: "koinonia@afmindia.org",
    established: "1 March 2026",
    heroImage: "/fam.jpg",
    cardImage: "/ko03.jpg",
    leaders: [
      {
      
        name: "Minister Faith",
        position: "Preceeding Minister",
        bio: "Minister brings a heart of compassion and a gift for building community wherever he ministers.",
        photo: "/images/minifaithbanner.jpeg",
        presentation: "banner",
    
      },
      {
       
        name: "Minister Bertha",
        position: "Preceeding Minister",
        bio: "MInister Nathaniel is an anointed teacher of the Word with a passion for seeing every believer grow to spiritual maturity.",
        photo: "/images/minikaylabanner.jpeg",
        presentation: "banner",
    
      },
    ],
    serviceTimes: [
      { day: "Sunday", name: "Morning Worship", time: "10:00 AM" },
      { day: "Wednesday", name: "Midweek Service", time: "18:30 PM" },
      { day: "Friday", name: "Bible Study", time: "18:00 PM" },
      { day: "Saturday", name: "Youth Fellowship", time: "16:00 PM" },
    ],
    ministries: [
      { name: "Youth Ministry", description: "A generation on fire for God.", icon: "Users" },
      { name: "Women's Fellowship", description: "Virtuous women growing together in Christ.", icon: "Heart" },
      { name: "Men's Fellowship", description: "Kingdom men standing firm in faith.", icon: "Shield" },
      { name: "Praise Team", description: "Songs of praise that usher in God's presence.", icon: "Music" },
      { name: "Evangelism Team", description: "Sharing the love of Christ in our communities.", icon: "Globe" },
    ],
    gallery: [
      "/ko.jpg",
      "/ko1.jpg",
      "/ko07.jpg",
      "/ko05.jpg",
    ],
  },
  


{
    id: "6",
    slug: "bethel",
    name: "Bethel Assembly",
    tagline: "House Of God",
    description: "Bethel Jacob slept at this location while fleeing from his brother Esau and saw a vision of a ladder or stairway reaching to heaven with angels ascending and descending. He named the place Bethel because he felt it was the gate of heaven.",
    story:
      "Established on 18 July 2026, Bethel Assembly is the sixth assembly of AFM in India. With a strong emphasis on discipleship, the assembly is committed to raising spiritually grounded believers who are rooted in God's Word, growing in their relationship with Christ and equipped to live out their faith. It seeks to build a community where spiritual growth goes beyond gathering for worship and extends into a lifelong journey of learning, transformation and service.\n\nDriven by the shared mission of soul-winning and discipleship, Bethel Assembly is dedicated to proclaiming the Gospel of Jesus Christ and nurturing believers into mature followers of Christ. Under the leadership of Minister Tafadzwa Nkala, the assembly continues to pursue this vision through Sunday worship services, Bible studies, prayer meetings, youth fellowships and community outreach.\n\nWelcoming families, youth, children and people from all walks of life, Bethel Assembly strives to be a place where lives are transformed, faith is strengthened and believers are equipped to serve God and His Kingdom.",
    location: "Limda, Waghodia, Vadodara, Gujarat, India",
    mapLocation: { state: "Gujarat", city: "Vadodara", x: 22.4, y: 49 },
    address: " Vadodara , near Parul University Fusion cinema",
    phone: ". +91 81417 66854",
    email: "bethel@afmindia.org",
    established: "18 July 2026",
    heroImage: "/bethel.jpeg",
    cardImage: "/bethel.jpeg",
    leaders: [
      {
        name: " T. Nkala ",
        position: "Preceeding Minister",
        bio: "Minister brings a heart of compassion and a gift for building community wherever he ministers.",
        photo: "/nkala.jpg",
      },
    ],
    serviceTimes: [
      { day: "Sunday", name: "Morning Worship", time: "10:00 AM" },
      { day: "Wednesday", name: "Midweek Service", time: "18:30 PM" },
      { day: "Friday", name: "Bible Study", time: "18:00 PM" },
      { day: "Saturday", name: "Youth Fellowship", time: "16:00 PM" },
    ],
    ministries: [
      { name: "Youth Ministry", description: "A generation on fire for God.", icon: "Users" },
      { name: "Women's Fellowship", description: "Virtuous women growing together in Christ.", icon: "Heart" },
      { name: "Men's Fellowship", description: "Kingdom men standing firm in faith.", icon: "Shield" },
      { name: "Praise Team", description: "Songs of praise that usher in God's presence.", icon: "Music" },
      { name: "Evangelism Team", description: "Sharing the love of Christ in our communities.", icon: "Globe" },
    ],
    gallery: [
      "/ko.jpg",
      "/ko1.jpg",
      "/ko07.jpg",
      "/ko05.jpg",
    ],
  },
  

{
    id: "7",
    slug: "salem",
    name: "Salem Assembly",
    tagline: "Peace",
    description: "Salem is an ancient place name tied to peace, most notably the city ruled by Melchizedek. It comes from the Hebrew root šālēm (related to shalom), meaning whole, complete, or peace,",
    story:
      "Established on 13 September 2026, Salem Assembly is the seventh assembly of AFM in India. Inspired by the meaning of Salem, associated with peace, the assembly seeks to be a place of peace, hope and spiritual restoration, where people can encounter the love of God and experience the peace that comes through Jesus Christ. With a heart for serving others, Salem Assembly is committed to fostering an atmosphere of unity, love and spiritual growth.\n\nDriven by the shared mission of soul-winning and discipleship, the assembly is dedicated to proclaiming the Gospel of Jesus Christ and nurturing believers in their walk with God. Under the leadership of Minister Shekaina, Salem Assembly continues to pursue this vision through Sunday worship services, Bible studies, prayer meetings, youth fellowships and community outreach.\n\nWelcoming families, youth, children and people from all walks of life, Salem Assembly strives to be a place where faith is strengthened, lives are touched and the peace of Christ is shared with the wider community.",
    location: "Khanna, DBU University, Punjab, India",
    mapLocation: { state: "Punjab", city: "Khanna", x: 30.7, y: 23.7 },
    address: "Khanna, DBU University, Punjab, India",
    phone: ". +91 81417 66854",
    email: "bethel@afmindia.org",
    established: "18 July 2026",
    heroImage: "/bethel.jpeg",
    cardImage: "/bethel.jpeg",
    leaders: [
      {
        name: "Shekainah Mapepa ",
        position: "Preceeding Minister",
        bio: "Minister brings a heart of compassion and a gift for building community wherever he ministers.",
        photo: "/sheky.jpg",
      },
    ],
    serviceTimes: [
      { day: "Saturday", name: "Morning Worship", time: "10:00 AM" },
      { day: "Wednesday", name: "Midweek Service", time: "18:30 PM" },
      { day: "Friday", name: "Bible Study", time: "18:00 PM" },
      { day: "Saturday", name: "Youth Fellowship", time: "16:00 PM" },
    ],
    ministries: [
      { name: "Youth Ministry", description: "A generation on fire for God.", icon: "Users" },
      { name: "Women's Fellowship", description: "Virtuous women growing together in Christ.", icon: "Heart" },
      { name: "Men's Fellowship", description: "Kingdom men standing firm in faith.", icon: "Shield" },
      { name: "Praise Team", description: "Songs of praise that usher in God's presence.", icon: "Music" },
      { name: "Evangelism Team", description: "Sharing the love of Christ in our communities.", icon: "Globe" },
    ],
    gallery: [
      "/IMAGES/",
      "/ko1.jpg",
      "/ko07.jpg",
      "/ko05.jpg",
    ],
  },
  {
    id: "8",
    slug: "ruach",
    name: "Ruach Assembly",
    tagline: "Spirit, wind, or breath",
    description:
      "Established on 30 December 2026, Ruach Assembly is a fellowship committed to experiencing and embracing the person, presence and move of the Holy Spirit. Inspired by the meaning of Ruach, a Hebrew word associated with spirit, breath and wind, the assembly seeks to cultivate an atmosphere where believers grow in their relationship with the Holy Spirit, are strengthened in faith and are empowered to live out God's purpose. It is a place where worship, prayer and spiritual growth remain central to the life of the church.\n\nDriven by the shared mission of soul-winning and discipleship, Ruach Assembly is dedicated to proclaiming the Gospel of Jesus Christ and nurturing believers into mature followers of Christ. The assembly is led by Minister Peter Chokurongerwa, alongside Ms. Kundai Mashange. Through Sunday worship services, Bible studies, prayer meetings, youth fellowships and community outreach, it seeks to serve families, children, young people and the wider community.\n\nRuach Assembly aspires to be a welcoming spiritual community where lives are transformed, believers are equipped and the work of the Holy Spirit is embraced in every aspect of Christian living.",
    location: "Kakinada, Andhra Pradesh, India",
    mapLocation: { state: "Andhra Pradesh", city: "Kakinada", x: 40.368, y: 70.106 },
    address: "Kakinada, Andhra Pradesh, India",
    phone: "",
    email: "",
    established: "30 December 2026",
    heroImage: "",
    cardImage: "/afm-carousel-logo.png",
    leaders: [
      {
        name: "Minister Peter Chokurongerwa",
        position: "Assembly Leader",
        bio: "",
        photo: "",
      },
      {
        name: "Ms. Kundai Mashange",
        position: "Leadership",
        bio: "",
        photo: "",
      },
    ],
    serviceTimes: [],
    ministries: [],
    gallery: [],
  },
  
{
    id: "9",
    slug: "Banur",
    name: "Petra Assembly",
    tagline: "Rock of Ages",
    description:
      "Established on 30 December 2026, Petra Assembly is founded on a commitment to sound biblical doctrine and the proclamation of the undiluted Gospel of Jesus Christ. Inspired by the meaning of Petra, meaning rock, the assembly seeks to build a community of believers firmly grounded in the Word of God, unwavering in their faith and committed to living according to biblical principles. Its desire is to uphold the truth of Scripture and provide a strong spiritual foundation for every believer.\n\nDriven by the shared mission of soul-winning and discipleship, Petra Assembly is dedicated to reaching people with the Gospel and nurturing believers into mature followers of Christ. Under the leadership of Minister Tinevimbo, the assembly pursues this vision through Sunday worship services, Bible studies, prayer meetings, youth fellowships and community outreach.\n\nWelcoming families, children, young people and individuals from all walks of life, Petra Assembly strives to be a place where biblical truth is upheld, faith is strengthened and lives are transformed through the power of God's Word.",
    location: "Banur, Punjab, India",
    mapLocation: { state: "Punjab", city: "Banur", x: 32.094, y: 23.706 },
    address: "Banur, Punjab, India",
    phone: "",
    email: "",
    established: "30 December 2026",
    heroImage: "",
    cardImage: "/afm-carousel-logo.png",
    leaders: [
      {
        name: "Minister Tine",
        position: "State Minister",
        bio: "Minster  has served the Lord faithfully for some months, leading with a heart for evangelism and discipleship.",
        photo: "/images/minitinebanner.jpeg",
        presentation: "banner",
      },
    ],
    serviceTimes: [],
    ministries: [],
    gallery: [],
  },
  {
    id: "10",
    slug: "hebron",
    name: "Hebron Assembly",
    tagline: "A Life Set Apart for God",
    description:
      "Established on 30 December 2026, Hebron Assembly is founded on the biblical principle of holiness and the call to live a life set apart for God. The assembly is committed to cultivating a community of believers who pursue righteousness, purity and wholehearted devotion to Christ. With holiness as its defining identity, Hebron Assembly seeks to encourage believers to reflect the character of Christ in their daily lives and remain steadfast in their walk with God.\n\nDriven by the shared mission of soul-winning and discipleship, Hebron Assembly is dedicated to proclaiming the Gospel of Jesus Christ and nurturing believers into spiritually mature followers of Christ. The assembly is led by Minister Chairman Jacob Chiwara, alongside Ms. Trish. Through Sunday worship services, Bible studies, prayer meetings, youth fellowships and community outreach, it seeks to create opportunities for spiritual growth, fellowship and service.\n\nWelcoming families, children, young people and individuals from all walks of life, Hebron Assembly strives to be a place where faith is strengthened, lives are transformed and believers are encouraged to pursue holiness in every aspect of life.",
    location: "Raipur, Chhattisgarh, India",
    mapLocation: { state: "Chhattisgarh", city: "Raipur", x: 46.167, y: 54.731 },
    address: "Raipur, Chhattisgarh, India",
    phone: "",
    email: "",
    established: "30 December 2026",
    heroImage: "",
    cardImage: "/afm-carousel-logo.png",
    leaders: [
      {
        name: "Chairman Jacob Chiwara",
        position: "Assembly Leader",
        bio: "",
        photo: "",
      },
      {
        name: "Ms. Trish",
        position: "Leadership",
        bio: "",
        photo: "",
      },
    ],
    serviceTimes: [],
    ministries: [],
    gallery: [],
  },
];