// ==================== MOVIE DATABASE ====================
// TODO: Get your API Key from https://www.themoviedb.org/settings/api
const TMDB_API_KEY = '5d75961e680a6c0b9a674728551f302a'; // Demo key or leave empty
const TMDB_BASE_URL = 'https://api.themoviedb.org/3';
const TMDB_IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500';

let movieDatabase = {
    trending: [
        {
            title: "Stranger Things",
            year: "2024",
            rating: "16+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/igfo3Wt9QvXEGMPvkh8bRSel9r2.jpg",
            videoUrl: "https://youtu.be/b9EkMc79ZSU?si=hkL_qep5CPedO3zO"
        },
        {
            title: "The Witcher",
            year: "2023",
            rating: "18+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/hoVuI69nygLQBJ4FqgRKnukDeKt.jpg",
            videoUrl: "https://youtu.be/ndl1W4ltcmg?si=yJwbDgEUQ3HsdX4h"
        },
        {
            title: "Wednesday",
            year: "2024",
            rating: "13+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/iHSwvRVsRyxpX7FE7GbviaDvgGZ.jpg",
            videoUrl: "https://youtu.be/Di310WS8zLk?si=qhvxcdP2R3c7Q2He"
        },
        {
            title: "The Crown",
            year: "2023",
            rating: "16+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/1E5baAAmy5ue8TukEO0quYoDxny.jpg",
            videoUrl: "https://youtu.be/JWtnJjn6ng0?si=fhjyZoXkqY0fvU0i"
        },
        {
            title: "Squid Game",
            year: "2024",
            rating: "18+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/qgYK2c5Yl6h0K7s0ClLa3lIcKuV.jpg",
            videoUrl: "https://youtu.be/oqxAJKy0ii4?si=Irc42FfQhC1dh08x"
        },
        {
            title: "Avatar: The Last Airbender",
            year: "2024",
            rating: "13+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/imlTCObfzISogbvcwB1dokoXAIc.jpg",
            videoUrl: "https://youtu.be/oZoZ1ivUdjU?si=xHPn9jZDkcK4iR-2"
        },
        {
            title: "One Piece",
            year: "2023",
            rating: "13+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/qD211Hb5XwFxrszzBBe5EUYJerh.jpg",
            videoUrl: "https://youtu.be/Ades3pQbeh8?si=47Gq7bXWNoWewDB6"
        },
        {
            title: "The Last of Us",
            year: "2023",
            rating: "18+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/lY2DhbA7Hy44fAKddr06UrXWWaQ.jpg",
            videoUrl: "https://youtu.be/uLtkt8BonwM?si=Dmv3wr8aDwlal4FH"
        },
        {
            title: "House of the Dragon",
            year: "2024",
            rating: "18+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/2xGcSLyTAzConiHAByWqhfLiatT.jpg",
            videoUrl: "https://youtu.be/YN2H_sKcmGw?si=8Usz0JuRlYZpxYWl"
        },
        {
            title: "3 Body Problem",
            year: "2024",
            rating: "16+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/ciizJ9Okzt9tBBGK7Q3T14LFT2j.jpg",
            videoUrl: "https://youtu.be/SdvzhCL7vIA?si=Jb5fJ3dW5Soqrq0F"
        }
    ],
    action: [
        {
            title: "Extraction",
            year: "2023",
            rating: "18+",
            poster: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?w=500&h=300&fit=crop",
            videoUrl: "https://youtu.be/L6P3nI6VnlY?si=gF9LKCrGjLsze9wX"
        },
        {
            title: "The Gray Man",
            year: "2023",
            rating: "16+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/kMJ5vJvonNFlnQAjksRUlsYCd26.jpg",
            videoUrl: "https://youtu.be/BmllggGO4pM?si=djF7cB83IWBWFD60"
        },
        {
            title: "Red Notice",
            year: "2022",
            rating: "13+",
            poster: "https://images.unsplash.com/photo-1509347528160-9a9e33742cdb?w=500&h=300&fit=crop",
            videoUrl: "https://youtu.be/Pj0wz7zu3Ms?si=BBSYjK5bPdF8WS5F"
        },
        {
            title: "6 Underground",
            year: "2022",
            rating: "18+",
            poster: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?w=500&h=300&fit=crop",
            videoUrl: "https://youtu.be/YLE85olJjp8?si=8AppXFgShiXFgCTB"
        },
        {
            title: "Army of the Dead",
            year: "2023",
            rating: "18+",
            poster: "https://images.unsplash.com/photo-1509281373149-e957c6296406?w=500&h=300&fit=crop",
            videoUrl: "https://youtu.be/tI1JGPhYBS8?si=sL_AYQG4aaakmnQX"
        },
        {
            title: "John Wick: Chapter 4",
            year: "2023",
            rating: "18+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/7I6VUdPj6tQECNHdviJkUHD2u89.jpg",
            videoUrl: "https://youtu.be/qEVUtrk8_B4?si=vD3Bmdlv0DJUMr07"
        },
        {
            title: "Mission: Impossible - Dead Reckoning",
            year: "2023",
            rating: "13+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/628Dep6AxEtDxjZoGP78TsOxYbK.jpg",
            videoUrl: "https://youtu.be/avz06PDqDbM?si=BNYMf_n4zjGU7HsI"
        },
        {
            title: "Top Gun: Maverick",
            year: "2022",
            rating: "13+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/AaV1YIdWKnjAIAOe8UUKBFm327v.jpg",
            videoUrl: "https://youtu.be/giXco2jaZ_4?si=LZu8mkEDnFWvpcRb"
        },
        {
            title: "The Batman",
            year: "2022",
            rating: "13+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/pHdwHzsiWkZrgHGXGJJ2NVp5up2.jpg",
            videoUrl: "https://youtu.be/mqqft2x_Aa4?si=uB_Wn7UO8laBB2Ed"
        },
        {
            title: "Bullet Train",
            year: "2022",
            rating: "18+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/y2Ca1neKke2mGPMaHzlCNDVZqsK.jpg",
            videoUrl: "https://youtu.be/0IOsk2Vlc4o?si=zBGGxX20INlHBdkq"
        }
    ],
    scifi: [
        {
            title: "Black Mirror",
            year: "2024",
            rating: "16+",
            poster: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=500&h=300&fit=crop",
            videoUrl: "https://youtu.be/1iqra1ojEvM?si=huD9FtAULF1ElZPw"
        },
        {
            title: "Dark",
            year: "2023",
            rating: "16+",
            poster: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=500&h=300&fit=crop",
            videoUrl: "https://youtu.be/ESEUoa-mz2c?si=a2S4WsSVgo2kN1H9"
        },
        {
            title: "Altered Carbon",
            year: "2022",
            rating: "18+",
            poster: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=500&h=300&fit=crop",
            videoUrl: "https://youtu.be/M8PsZki6NGU?si=7bsSHtZtqkAMYqH0"
        },
        {
            title: "Lost in Space",
            year: "2023",
            rating: "13+",
            poster: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?w=500&h=300&fit=crop",
            videoUrl: "https://youtu.be/fzmM0AB60QQ?si=b9Jbq26RdB4FXGkv"
        },
        {
            title: "The OA",
            year: "2022",
            rating: "16+",
            poster: "https://images.unsplash.com/photo-1464802686167-b939a6910659?w=500&h=300&fit=crop",
            videoUrl: "https://youtu.be/DvHJtez2IlY?si=T9EyRm2lAbI3zwE-"
        },
        {
            title: "Dune: Part Two",
            year: "2024",
            rating: "13+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg",
            videoUrl: "https://youtu.be/Way9Dexny3w?si=M5wM-L7qJcYFcLta"
        },
        {
            title: "The Mandalorian",
            year: "2023",
            rating: "13+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/9zcbqSxdsRMZWHYtyCd1nXPr2xq.jpg",
            videoUrl: "https://youtu.be/aOC8E8z_ifw?si=yN-A49wGukjt9bLG"
        },
        {
            title: "Andor",
            year: "2023",
            rating: "13+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/kCGwvjpqM1owt9kI4pkYPJWJLvc.jpg",
            videoUrl: "https://youtu.be/cKOegEuCcfw?si=mxhvU7J4svT5scyq"
        },
        {
            title: "Foundation",
            year: "2023",
            rating: "16+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/7NNNXo0qG2SqH4JoG7GPvJ2hzes.jpg",
            videoUrl: "https://youtu.be/X4QYV5GTz7c?si=OZby4VAffpu3FpYc"
        },
        {
            title: "Rebel Moon",
            year: "2023",
            rating: "13+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/tpiqEVTLRz2Mq7eLq5DT8jSrp71.jpg",
            videoUrl: "https://youtu.be/fhr3MzT6exg?si=VvJLgjGLcbMBI5G4"
        }
    ],
    drama: [
        {
            title: "Ozark",
            year: "2023",
            rating: "18+",
            poster: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=500&h=300&fit=crop",
            videoUrl: "https://youtu.be/5hAXVqrljbs?si=WVFSIzBP3PRECw9S"
        },
        {
            title: "The Queen's Gambit",
            year: "2022",
            rating: "16+",
            poster: "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=500&h=300&fit=crop",
            videoUrl: "https://youtu.be/oZn3qSgmLqI?si=wrlJK9hnLsYRCnOi"
        },
        {
            title: "Bridgerton",
            year: "2024",
            rating: "18+",
            poster: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=500&h=300&fit=crop",
            videoUrl: "https://youtu.be/gpv7ayf_tyE?si=0O4JntKZLeNbZ4ew"
        },
        {
            title: "The Diplomat",
            year: "2024",
            rating: "16+",
            poster: "https://images.unsplash.com/photo-1499209974431-9dddcece7f88?w=500&h=300&fit=crop",
            videoUrl: "https://youtu.be/CnEOLuCojY0?si=Xq1xGn_nkxcjnO5f"
        },
        {
            title: "You",
            year: "2023",
            rating: "18+",
            poster: "https://images.unsplash.com/photo-1511895426328-dc8714191300?w=500&h=300&fit=crop",
            videoUrl: "https://youtu.be/v99ooSjCVhg?si=3Vzw3lvefwx-BUeT"
        },
        {
            title: "Succession",
            year: "2023",
            rating: "16+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/bcdUYUFk8GdpZJPiSAas9UeocLH.jpg",
            videoUrl: "https://youtu.be/OzYxJV_rmE8?si=4oDlLvZ5SoIdHHBB"
        },
        {
            title: "The Bear",
            year: "2023",
            rating: "16+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/wHNwlE6ftEpgjVbdhLXOtv1hLs0.jpg",
            videoUrl: "https://youtu.be/gBmkI4jlaIo?si=2wk17rhmfhHQGnMC"
        },
        {
            title: "Breaking Bad",
            year: "2013",
            rating: "18+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg",
            videoUrl: "https://youtu.be/HhesaQXLuRY?si=qguP-LbwRjcO06Ru"
        },
        {
            title: "Better Call Saul",
            year: "2022",
            rating: "16+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/hPea3Qy5Gd6z4kJLUruBbwAH8Rm.jpg",
            videoUrl: "https://youtu.be/HN4oydykJFc?si=NMzsIdLqnM_5XLW9"
        },
        {
            title: "Peaky Blinders",
            year: "2022",
            rating: "18+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/l8v3gJDlASN0lNn51gR8zQJsu5O.jpg",
            videoUrl: "https://youtu.be/oVzVdvGIC7U?si=qKmSLCVYgEeGu7dA"
        }
    ],
    comedy: [
        {
            title: "Barbie",
            year: "2023",
            rating: "13+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/3N5QNUqS76GFYNoEayfkkJyAyTN.jpg",
            videoUrl: "https://youtu.be/pBk4NYhWNMM?si=Cn66Vgf4G6k1Q99Q"
        },
        {
            title: "The Holdovers",
            year: "2023",
            rating: "16+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/fdfJVwWnMVTb3pWcODEKIlROWLP.jpg",
            videoUrl: "https://youtu.be/AhKLpJmHhIg?si=uBfBN7IINsjwYBGT"
        },
        {
            title: "Deadpool & Wolverine",
            year: "2024",
            rating: "18+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/ufpeVEM64uZHPpzzeiDNIAdaeOD.jpg",
            videoUrl: "https://youtu.be/73_1biulkYk?si=UOVDmFVb2-34v81L"
        },
        {
            title: "Mean Girls",
            year: "2024",
            rating: "13+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/accTIUygtg24TM7wT7uQMMdvYUW.jpg",
            videoUrl: "https://youtu.be/fFtdbEgnUOk?si=qW3t8ZIzWHHzvV-Y"
        },
        {
            title: "The Fall Guy",
            year: "2024",
            rating: "13+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/2rjI2uXmjitMAaXVO21r9ao7v2j.jpg",
            videoUrl: "https://youtu.be/j7jPnwVGdZ8?si=DhZeMUXtsmxdndMm"
        },
        {
            title: "Ted Lasso",
            year: "2023",
            rating: "16+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/wImNeqxKsqmJ5OBw8j3I37GNFN3.jpg",
            videoUrl: "https://youtu.be/3u7EIiohs6U?si=-go3c_ybXzIkOmyJ"
        },
        {
            title: "The Office",
            year: "2013",
            rating: "13+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/bY2J2Jq8rSrKm5xCFtzYzqFh44o.jpg",
            videoUrl: "https://youtu.be/MIEVoulYZM0?si=KOL8Q3xFZ8Ccz-9T"
        },
        {
            title: "Brooklyn Nine-Nine",
            year: "2021",
            rating: "13+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/wyspZaGs7CXceV3Ct7NJhcKNDkn.jpg",
            videoUrl: "https://youtu.be/sEOuJ4z5aTc?si=Pq9JhC2JvPSw0V8A"
        },
        {
            title: "Friends",
            year: "2004",
            rating: "13+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/rYPATzinzCoJPOrjSsJGrIssI8g.jpg",
            videoUrl: "https://youtu.be/Zg2LCD5QOJs?si=Em-aHbk23yTQSKDs"
        },
        {
            title: "Modern Family",
            year: "2020",
            rating: "13+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/gOiwQTShQ2zkk1nTztJtY7FfDjq.jpg",
            videoUrl: "https://youtu.be/Ub_lfN2VMIo?si=hD4NI2dx69jwgibl"
        }
    ],
    horror: [
        {
            title: "Smile 2",
            year: "2024",
            rating: "18+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/iR79ciqhtaZ9BE7YFA1HpCHQgX4.jpg",
            videoUrl: "https://youtu.be/0HY6QFlBzUY?si=Taqn_cf5BN9S2dJT"
        },
        {
            title: "A Quiet Place: Day One",
            year: "2024",
            rating: "16+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/6XjMwQTvnICBz6TguiDKkDVHvgS.jpg",
            videoUrl: "https://youtu.be/YPY7J-flzE8?si=4Z6HYHc6R6cpMHvn"
        },
        {
            title: "Talk to Me",
            year: "2023",
            rating: "18+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/46Os8U0DEPmI0OnvKDxucl6SLVZ.jpg",
            videoUrl: "https://youtu.be/aLAKJu9aJys?si=5cbpNZ5Q8zx-wfs8"
        },
        {
            title: "Five Nights at Freddy's",
            year: "2023",
            rating: "16+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/7NRGAtu8E4343NSKwhkgmVRDINw.jpg",
            videoUrl: "https://youtu.be/0VH9WCFV6XQ?si=s0AHaQjW-Ic6FmHb"
        },
        {
            title: "M3GAN",
            year: "2023",
            rating: "16+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/cT9ZfwoPDk8JbgkessmQgxAWiaM.jpg",
            videoUrl: "https://youtu.be/BRb4U99OU80?si=I7dKMV9TDIJCCBRN"
        },
        {
            title: "Hereditary",
            year: "2018",
            rating: "18+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/gJbTXKNTL6O7r7PzF6ZRkJGBlPp.jpg",
            videoUrl: "https://youtu.be/V6wWKNij_1M?si=kEzYrzKcsLis3u-0"
        },
        {
            title: "The Conjuring",
            year: "2013",
            rating: "18+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/aQCCpAIdWAp6wyFgjMry4okwrZo.jpg",
            videoUrl: "https://youtu.be/bMgfsdYoEEo?si=In2ty2KBWf_db_Qq"
        },
        {
            title: "It",
            year: "2017",
            rating: "18+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/tcheoA2nPATCm2vvXw2hVQoaEFD.jpg",
            videoUrl: "https://youtu.be/xKJmEC5ieOk?si=Rqo0AnzAGZ4qvWwn"
        },
        {
            title: "Get Out",
            year: "2017",
            rating: "18+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/o8dPH0ZSIyyViP6rjRX1djwCUwI.jpg",
            videoUrl: "https://youtu.be/DzfpyUB60YY?si=uwOO7M-I3AyNuCy3"
        },
        {
            title: "Us",
            year: "2019",
            rating: "18+",
            poster: "https://media.themoviedb.org/t/p/w1066_and_h600_face/jpxG0B53lK0x14e0dI6UaT9VwT1.jpg",
            videoUrl: "https://youtu.be/hNCmb-4oXJA?si=SzTsYhwVvCBJdxRE"
        }
    ]
};

// Load from local storage if valid
const savedMovies = localStorage.getItem('movieDatabase');
if (savedMovies) {
    try {
        const parsed = JSON.parse(savedMovies);
        // Only load if it looks valid
        if (parsed.trending) {
            movieDatabase = parsed;
        }
    } catch (e) {
        console.error("Failed to parse saved movies", e);
    }
}

// ==================== INITIALIZATION ====================
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

async function initializeApp() {
    setupLandingPage(); // Setup landing page interactions
    setupNavbar();
    setupNavigation();
    setupSearch(); // Initialize search
    setupProfileDropdown();
    setupHeroBanner();
    setupHeroAnimation();
    renderMovieRows();
    renderOtherPages();
    setupEventListeners();
    setupYouTubeAPI(); // Initialize YouTube API

    // Attempt to enrich database with TMDB data
    await enrichMovieDatabase();
}

// ==================== TMDB INTEGRATION ====================
async function enrichMovieDatabase() {
    if (!TMDB_API_KEY) {
        console.log('TMDB API Key missing. Skipping auto-import.');
        return;
    }

    console.log('Fetching data from TMDB...');
    let hasUpdates = false;

    // Iterate through all categories
    for (const category in movieDatabase) {
        for (const movie of movieDatabase[category]) {
            // Only fetch if poster or videoUrl is missing
            if (!movie.poster || movie.poster === "" || !movie.videoUrl || movie.videoUrl === "") {
                try {
                    const tmdbData = await fetchTMDBData(movie.title, movie.year);

                    if (tmdbData) {
                        if (!movie.poster || movie.poster === "") {
                            if (tmdbData.poster_path) {
                                movie.poster = `${TMDB_IMAGE_BASE_URL}${tmdbData.poster_path}`;
                                hasUpdates = true;
                            }
                        }

                        if (!movie.videoUrl || movie.videoUrl === "") {
                            if (tmdbData.id) {
                                const videoKey = await fetchTMDBVideo(tmdbData.id);
                                if (videoKey) {
                                    movie.videoUrl = `https://www.youtube.com/embed/${videoKey}`;
                                    hasUpdates = true;
                                }
                            }
                        }
                    }
                } catch (err) {
                    console.error(`Failed to fetch data for ${movie.title}:`, err);
                }
            }
        }
    }

    if (hasUpdates) {
        console.log('Database updated with TMDB data. Re-rendering...');
        localStorage.setItem('movieDatabase', JSON.stringify(movieDatabase));
        renderMovieRows();
        renderOtherPages();
    }
}

async function fetchTMDBData(title, year) {
    try {
        // Search by title and year
        const query = encodeURIComponent(title);
        const url = `${TMDB_BASE_URL}/search/multi?api_key=${TMDB_API_KEY}&query=${query}&include_adult=false`;

        const response = await fetch(url);
        const data = await response.json();

        if (data.results && data.results.length > 0) {
            // Find best match (prefer exact title match using flexible comparison)
            // Just use first result if exact match is tricky to guarantee with years
            const exactMatch = data.results.find(
                item => (item.title === title || item.name === title)
            );
            return exactMatch || data.results[0];
        }
        return null;
    } catch (e) {
        console.error('TMDB Search Error:', e);
        return null;
    }
}

async function fetchTMDBVideo(tmdbId) {
    try {
        const url = `${TMDB_BASE_URL}/movie/${tmdbId}/videos?api_key=${TMDB_API_KEY}&language=en-US`;
        const tvUrl = `${TMDB_BASE_URL}/tv/${tmdbId}/videos?api_key=${TMDB_API_KEY}&language=en-US`;

        // Try movie endpoint first
        let response = await fetch(url);
        if (!response.ok) {
            // If failed (404), might be a TV show
            response = await fetch(tvUrl);
        }

        const data = await response.json();

        if (data.results && data.results.length > 0) {
            // Prefer Trailer, then Teaser
            const trailer = data.results.find(v => v.site === 'YouTube' && v.type === 'Trailer');
            const video = trailer || data.results.find(v => v.site === 'YouTube');
            return video ? video.key : null;
        }
        return null;
    } catch (e) {
        console.error('TMDB Video Error:', e);
        return null;
    }
}

// ==================== NAVBAR SCROLL EFFECT ====================
function setupNavbar() {
    const navbar = document.getElementById('navbar');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

// ==================== NAVIGATION SYSTEM ====================
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const pages = document.querySelectorAll('.page-content');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetPage = link.getAttribute('data-page');

            // Update active nav link
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            // Show target page
            pages.forEach(page => {
                page.classList.remove('active');
                if (page.id === targetPage) {
                    page.classList.add('active');
                }
            });

            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
}

// ==================== PROFILE DROPDOWN ====================
// ==================== SEARCH FUNCTIONALITY ====================
function setupSearch() {
    const searchInput = document.getElementById('search-input');
    if (!searchInput) return;

    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase().trim();
        const container = document.getElementById('movie-containers');

        if (query.length === 0) {
            renderMovieRows(); // Restore original content
            return;
        }

        // Search logic: flattened unique list
        const results = [];
        const seen = new Set();

        Object.values(movieDatabase).flat().forEach(movie => {
            if ((movie.title.toLowerCase().includes(query) ||
                (movie.genre && movie.genre.toLowerCase().includes(query))) &&
                !seen.has(movie.title)) {
                seen.add(movie.title);
                results.push(movie);
            }
        });

        container.innerHTML = '';
        if (results.length > 0) {
            // reused createMovieRow logic but with wrapping for grid-like result
            const moviesHTML = results.map(movie => `
                <div class="movie-card" 
                     data-title="${movie.title}"
                     data-poster="${movie.poster}"
                     data-video="${movie.videoUrl || ''}"
                     style="background-image: url('${movie.poster}'); margin-bottom: 20px;">
                    <div class="movie-overlay">
                        <h3 class="movie-title">${movie.title}</h3>
                        <p class="movie-meta">${movie.year} • ${movie.rating}</p>
                    </div>
                    <div class="play-icon">▶</div>
                </div>
            `).join('');

            container.innerHTML = `
                <div class="movie-row">
                    <h2 class="row-title">Search Results for "${e.target.value}"</h2>
                    <div class="movie-slider" style="flex-wrap: wrap; overflow: visible;">
                        ${moviesHTML}
                    </div>
                </div>
            `;
            setupHoverVideos(); // Re-bind hover functionality
        } else {
            container.innerHTML = `<h2 class="row-title" style="text-align:center; margin-top: 50px; color: #666;">No results found for "${e.target.value}"</h2>`;
        }
    });
}

// ==================== PROFILE DROPDOWN ====================
function setupProfileDropdown() {
    const profileIcon = document.getElementById('profile-icon');
    const profileDropdown = document.getElementById('profile-dropdown');

    profileIcon.addEventListener('click', (e) => {
        e.stopPropagation();
        profileDropdown.classList.toggle('active');
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!profileDropdown.contains(e.target) && e.target !== profileIcon) {
            profileDropdown.classList.remove('active');
        }
    });

    // Handle profile menu clicks
    const profileLinks = profileDropdown.querySelectorAll('a');
    profileLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const action = link.getAttribute('href').substring(1);
            handleProfileAction(action);
        });
    });
}

function handleProfileAction(action) {
    const dropdown = document.getElementById('profile-dropdown');
    dropdown.classList.remove('active');

    switch (action) {
        case 'manage':
            alert('Manage Profiles clicked!\nHere you can edit, add, or remove user profiles.');
            break;
        case 'transfer':
            alert('Transfer Profile clicked!\nStart the process to move your profile data to a new account.');
            break;
        case 'account':
            alert('Account Settings clicked!\nManage your subscription, billing, and personal details.');
            break;
        case 'help':
            alert('Help Center clicked!\nVisit our support page for FAQs and contact information.');
            break;
        case 'signout':
            if (confirm('Are you sure you want to sign out?')) {
                // Show landing page
                document.getElementById('landing-page').classList.add('active');
                document.getElementById('navbar').classList.add('hidden');
                document.getElementById('main-content').style.display = 'none';
                window.scrollTo(0, 0);
            }
            break;
    }
}

// ==================== LANDING PAGE ====================
function setupLandingPage() {
    const landingPage = document.getElementById('landing-page');
    const navbar = document.getElementById('navbar');
    const mainContent = document.getElementById('main-content');
    const enterBtn = document.getElementById('get-started-btn');
    const signinBtn = document.getElementById('signin-btn');
    const emailInput = document.getElementById('signup-email');

    // Sign In Modal Elements
    const signinModal = document.getElementById('signin-modal');
    const closeSigninBtn = document.getElementById('close-signin-btn');
    const closeSigninOverlay = document.getElementById('close-signin');
    const signinForm = document.getElementById('signin-form');

    // Function to enter the main app
    const enterApp = () => {
        landingPage.classList.remove('active');
        navbar.classList.remove('hidden');
        mainContent.style.display = 'block';

        if (signinModal) {
            signinModal.classList.remove('active');
        }

        // Trigger resize for canvas animations
        window.dispatchEvent(new Event('resize'));
    };

    // Enter Button Logic
    if (enterBtn) {
        enterBtn.addEventListener('click', enterApp);
    }

    // Open Sign In Modal
    signinBtn.addEventListener('click', () => {
        signinModal.classList.add('active');
    });

    // Close Sign In Modal functions
    const closeSignin = () => {
        signinModal.classList.remove('active');
        if (signinForm) signinForm.reset();
    };

    if (closeSigninBtn) closeSigninBtn.addEventListener('click', closeSignin);
    if (closeSigninOverlay) closeSigninOverlay.addEventListener('click', closeSignin);

    // Sign In Form Submission
    if (signinForm) {
        signinForm.addEventListener('submit', (e) => {
            e.preventDefault();
            // Simulate successful login
            enterApp();
        });
    }
}

// ==================== HERO BANNER ====================
// ==================== HERO BANNER ====================
function setupHeroBanner() {
    const heroPlayBtn = document.getElementById('hero-play-btn');
    const heroTitle = 'Stranger Things';

    heroPlayBtn.addEventListener('click', () => {
        playVideo(heroTitle);
    });
}

// ==================== ANIMATED HERO BACKGROUND ====================
function setupHeroAnimation() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight * 0.85;

    // Particle system for animated background
    const particles = [];
    const particleCount = 100;

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 1 - 0.5;
            this.speedY = Math.random() * 1 - 0.5;
            this.opacity = Math.random() * 0.5 + 0.2;
        }

        update() {
            this.x += this.speedX;
            this.y += this.speedY;

            if (this.x > canvas.width) this.x = 0;
            if (this.x < 0) this.x = canvas.width;
            if (this.y > canvas.height) this.y = 0;
            if (this.y < 0) this.y = canvas.height;
        }

        draw() {
            ctx.fillStyle = `rgba(229, 9, 20, ${this.opacity})`;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    // Initialize particles
    for (let i = 0; i < particleCount; i++) {
        particles.push(new Particle());
    }

    // Animation loop
    function animate() {
        // Create gradient background
        const gradient = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
        gradient.addColorStop(0, '#0a0a0a');
        gradient.addColorStop(0.5, '#1a0a0a');
        gradient.addColorStop(1, '#0a0a0a');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        // Update and draw particles
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });

        // Draw connections
        particles.forEach((p1, i) => {
            particles.slice(i + 1).forEach(p2 => {
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);

                if (distance < 100) {
                    ctx.strokeStyle = `rgba(229, 9, 20, ${0.2 * (1 - distance / 100)})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.stroke();
                }
            });
        });

        requestAnimationFrame(animate);
    }

    animate();

    // Resize handler
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight * 0.85;
    });
}

// ==================== RENDER MOVIE ROWS ====================
function renderMovieRows() {
    const container = document.getElementById('movie-containers');
    container.innerHTML = ''; // Clear existing content

    // Title mapping for cleaner display
    const titleMap = {
        'trending': 'Trending Now',
        'action': 'Action & Adventure',
        'scifi': 'Sci-Fi & Fantasy',
        'drama': 'Drama Series',
        'comedy': 'Comedy Favorites',
        'horror': 'Bone-Chilling Horror'
    };

    // Render all categories found in database
    Object.keys(movieDatabase).forEach(key => {
        const title = titleMap[key] || key.charAt(0).toUpperCase() + key.slice(1);
        const movies = movieDatabase[key];

        if (movies && movies.length > 0) {
            const rowHTML = createMovieRow(title, movies);
            container.innerHTML += rowHTML;
        }
    });

    // Setup hover videos after rendering
    setupHoverVideos();
}

function createMovieRow(title, movies) {
    const moviesHTML = movies.map((movie, index) => `
        <div class="movie-card" 
             data-title="${movie.title}"
             data-poster="${movie.poster}"
             data-video="${movie.videoUrl || ''}"
             style="background-image: url('${movie.poster}')">
            <div class="movie-overlay">
                <h3 class="movie-title">${movie.title}</h3>
                <p class="movie-meta">${movie.year} • ${movie.rating}</p>
            </div>
            <div class="play-icon">▶</div>
        </div>
    `).join('');

    return `
        <div class="movie-row">
            <h2 class="row-title">${title}</h2>
            <div class="movie-slider">
                ${moviesHTML}
            </div>
        </div>
    `;
}

// ==================== HOVER VIDEO FUNCTIONALITY ====================
function setupHoverVideos() {
    const movieCards = document.querySelectorAll('.movie-card:not(.hover-initialized)');

    movieCards.forEach(card => {
        card.classList.add('hover-initialized');
        const title = card.getAttribute('data-title');
        const videoUrl = card.getAttribute('data-video');
        let hoverTimeout;
        let iframe = null;

        card.addEventListener('mouseenter', () => {
            if (!videoUrl) return;

            hoverTimeout = setTimeout(() => {
                // If already existing, don't create again
                if (card.querySelector('iframe')) return;

                const videoId = extractVideoID(videoUrl);
                if (videoId) {
                    iframe = document.createElement('iframe');
                    iframe.className = 'hover-video';
                    // Muted and autoplay for preview effect
                    iframe.src = `https://www.youtube.com/embed/${videoId}?autoplay=1&mute=1&controls=0&modestbranding=1&loop=1&playlist=${videoId}&playsinline=1&origin=${window.location.origin}`;
                    iframe.frameBorder = "0";
                    iframe.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture";
                    iframe.style.opacity = "0";
                    iframe.style.pointerEvents = "none"; // Make sure clicks go to card

                    // Add to card
                    card.prepend(iframe);

                    // Fade in slightly delayed to allow loading
                    setTimeout(() => {
                        if (iframe) iframe.style.opacity = "1";
                    }, 500);

                    // Add handling for load errors (e.g. blocked by policy)
                    iframe.onerror = () => {
                        if (iframe) iframe.remove();
                    };
                }
            }, 800); // Wait 800ms before showing preview
        });

        card.addEventListener('mouseleave', () => {
            clearTimeout(hoverTimeout);
            if (iframe) {
                iframe.remove();
                iframe = null;
            }
            // Clean up any remaining iframes just in case
            const existingIframe = card.querySelector('iframe');
            if (existingIframe) existingIframe.remove();
        });

        // Click to open full modal
        card.addEventListener('click', () => {
            playVideo(title);
        });
    });
}

function extractVideoID(url) {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
}

// ==================== RENDER OTHER PAGES ====================
function renderOtherPages() {
    // TV Shows
    const tvShowsGrid = document.getElementById('tv-shows-grid');
    tvShowsGrid.innerHTML = createContentGrid([...movieDatabase.trending, ...movieDatabase.drama]);

    // Movies
    const moviesGrid = document.getElementById('movies-grid');
    moviesGrid.innerHTML = createContentGrid([
        ...movieDatabase.action,
        ...movieDatabase.scifi,
        ...(movieDatabase.comedy || []),
        ...(movieDatabase.horror || [])
    ]);

    // New & Popular
    const newPopularGrid = document.getElementById('new-popular-grid');
    newPopularGrid.innerHTML = createContentGrid(movieDatabase.trending);

    // My List
    const myListGrid = document.getElementById('my-list-grid');
    myListGrid.innerHTML = createContentGrid(movieDatabase.drama);

    // Initialize hover/click listeners for all new cards
    setupHoverVideos();
}

function createContentGrid(items) {
    return items.map(item => `
        <div class="movie-card" 
             data-title="${item.title}"
             data-poster="${item.poster}"
             data-video="${item.videoUrl || ''}"
             style="background-image: url('${item.poster}')">
            <div class="movie-overlay">
                <h3 class="movie-title">${item.title}</h3>
                <p class="movie-meta">${item.year} • ${item.rating}</p>
            </div>
            <div class="play-icon">▶</div>
        </div>
    `).join('');
}


// ==================== YOUTUBE API SETUP ====================
let youtubePlayer = null;
let isYouTubeApiReady = false;

function setupYouTubeAPI() {
    const tag = document.createElement('script');
    tag.src = "https://www.youtube.com/iframe_api";
    const firstScriptTag = document.getElementsByTagName('script')[0];
    firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
}

// Global callback for YouTube API
window.onYouTubeIframeAPIReady = function () {
    isYouTubeApiReady = true;
    youtubePlayer = new YT.Player('youtube-player', {
        height: '100%',
        width: '100%',
        videoId: '', // Initial placeholder
        playerVars: {
            'playsinline': 1,
            'controls': 1,
            'modestbranding': 1,
            'rel': 0,
            'autoplay': 1,
            'enablejsapi': 1,
            'origin': window.location.origin
        },
        events: {
            'onStateChange': onPlayerStateChange
        }
    });
};

function onPlayerStateChange(event) {
    if (event.data === YT.PlayerState.ENDED) {
        // Optional: Close modal or show recommendations
    }
}

// ==================== VIDEO PLAYBACK ====================
async function playVideo(title) {
    const modal = document.getElementById('video-modal');
    const modalTitle = document.getElementById('modal-title');
    const videoPlayer = document.getElementById('modal-video');
    const videoSource = document.getElementById('video-source');
    const videoSourceWebm = document.getElementById('video-source-webm');
    const placeholder = document.getElementById('video-placeholder');
    const videoIframe = document.getElementById('video-iframe');

    modalTitle.textContent = title;

    // Show modal
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    // Find movie in database to check for YouTube link
    let movie = null;
    let found = false;
    for (const category in movieDatabase) {
        const item = movieDatabase[category].find(m => m.title === title);
        if (item) {
            movie = item;
            found = true;
            break;
        }
    }

    // Check for YouTube URL
    if (movie && movie.videoUrl) {
        // Hide standard player and placeholder
        videoPlayer.classList.remove('active');
        videoPlayer.src = ""; // Stop any local video
        videoPlayer.pause();
        placeholder.classList.add('hidden');

        // Play via YouTube API
        const videoId = extractVideoID(movie.videoUrl);
        if (videoId && youtubePlayer && youtubePlayer.loadVideoById) {
            youtubePlayer.loadVideoById({
                'videoId': videoId,
                'startSeconds': 0,
                'suggestedQuality': 'large'
            });
            // Show the player container (iframe)
            const playerElement = document.getElementById('youtube-player');
            if (playerElement) playerElement.classList.add('active');

            // Unmute just in case
            if (youtubePlayer.unMute) youtubePlayer.unMute();

            return;
        } else {
            console.error("YouTube Player not ready or ID invalid");
            // If player not ready, maybe retry or show loading?
            // For now, allow fallback to fail gracefully.
        }
    }

    // Fallback: Check for local video ONLY
    // Make sure YouTube player is hidden
    const playerElement = document.getElementById('youtube-player');
    if (playerElement) playerElement.classList.remove('active');
    if (youtubePlayer && youtubePlayer.stopVideo) youtubePlayer.stopVideo();

    // Try to load video from videos folder
    const videoFileName = title.toLowerCase().replace(/\s+/g, '-');
    const mp4Path = `videos/${videoFileName}.mp4`;
    const webmPath = `videos/${videoFileName}.webm`;

    // Check if video exists
    const hasVideo = await checkVideoExists(mp4Path) || await checkVideoExists(webmPath);

    if (hasVideo) {
        // Use real local video
        videoSource.src = mp4Path;
        videoSourceWebm.src = webmPath;

        videoPlayer.load();
        videoPlayer.classList.add('active');
        placeholder.classList.add('hidden');

        videoPlayer.play().catch(err => {
            console.log('Video play failed:', err);
            alert("Video not available for " + title);
            closeModal();
        });
    } else {
        // No video found at all - try to fetch on the fly one last time? 
        console.log("No video found for", title);

        // Try on-demand fetch if we have an API key and it wasn't fetched yet
        if (TMDB_API_KEY && (!movie.videoUrl || movie.videoUrl === "")) {
            try {
                const tmdbData = await fetchTMDBData(movie.title, movie.year);
                if (tmdbData && tmdbData.id) {
                    const videoKey = await fetchTMDBVideo(tmdbData.id);
                    if (videoKey) {
                        // Found it! Play it.
                        // Play via API
                        if (youtubePlayer && youtubePlayer.loadVideoById) {
                            youtubePlayer.loadVideoById(videoKey);
                            const pElem = document.getElementById('youtube-player');
                            if (pElem) pElem.classList.add('active');
                            videoPlayer.classList.remove('active');
                            placeholder.classList.add('hidden');
                            return;
                        }
                    }
                }
            } catch (e) {
                console.error("On-demand fetch failed", e);
            }
        }

        // If still nothing, close or show error
        alert("Sorry, no trailer available for this title yet.");
        closeModal();
    }
}

async function checkVideoExists(url) {
    try {
        const response = await fetch(url, { method: 'HEAD' });
        return response.ok;
    } catch {
        return false;
    }
}

function closeModal() {
    const modal = document.getElementById('video-modal');
    const videoPlayer = document.getElementById('modal-video');
    const placeholder = document.getElementById('video-placeholder');
    const videoIframe = document.getElementById('video-iframe');

    // Pause and reset video
    videoPlayer.pause();
    videoPlayer.currentTime = 0;
    videoPlayer.classList.remove('active');
    placeholder.classList.add('hidden'); // Always hide placeholder now

    // Reset YouTube Player API
    if (youtubePlayer && youtubePlayer.stopVideo) {
        youtubePlayer.stopVideo();
    }
    const playerElement = document.getElementById('youtube-player');
    if (playerElement) playerElement.classList.remove('active');

    // Hide modal
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// ==================== EVENT LISTENERS ====================
function setupEventListeners() {
    // Close modal on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            closeModal();
            const dropdown = document.getElementById('profile-dropdown');
            dropdown.classList.remove('active');
        }
    });

    // Prevent modal content clicks from closing
    const modalContent = document.querySelector('.modal-content');
    if (modalContent) {
        modalContent.addEventListener('click', (e) => {
            e.stopPropagation();
        });
    }
}

