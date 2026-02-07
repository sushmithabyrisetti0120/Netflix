# Netflix Clone - Hover-to-Play Feature

## ✨ How It Works

### Automatic Video Generation on Hover

When you hover over any movie poster:

1. **500ms delay** - Prevents accidental triggers
2. **Auto-generates video** - Creates a 3-second animated video in the background
3. **Caches the video** - Stores it in memory for instant replay
4. **Plays automatically** - Video fades in smoothly over the poster
5. **Stops on mouse leave** - Video pauses and resets

### Features

- **20 movie cards** with hover-to-play
- **Automatic video generation** using Canvas and MediaRecorder API
- **Smart caching** - Videos are generated once and reused
- **Smooth transitions** - Fade between poster and video
- **Click to expand** - Opens full-screen modal with controls

### Video Content

Each generated video includes:
- Netflix red gradient background
- Movie title in large text
- "NETFLIX" branding
- Animated pulsing circle
- Floating particles
- 3 seconds duration at 30fps

### Performance

- Videos generate in ~1-2 seconds
- Once cached, playback is instant
- No external files needed
- Works completely offline

## 🎯 Usage

1. **Hover** over any movie poster
2. Wait 500ms
3. Video automatically generates and plays
4. **Move away** to stop
5. **Hover again** for instant replay (cached)
6. **Click** to open full-screen modal

## 🚀 Benefits

- No manual video downloads needed
- Works immediately out of the box
- Professional Netflix-like experience
- Smooth, cinematic animations
- Fully functional demo

Enjoy your Netflix clone! 🎬
