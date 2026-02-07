# Quick Video Download Script
# This script helps you download sample video clips from YouTube

# Install yt-dlp if not already installed
# pip install yt-dlp

# Example commands to download and trim videos:

# Stranger Things
yt-dlp -f "best[height<=720]" --download-sections "*0-10" "https://www.youtube.com/watch?v=XcnHOQ-cHa0" -o "stranger-things.mp4"

# The Witcher
yt-dlp -f "best[height<=720]" --download-sections "*0-10" "https://www.youtube.com/watch?v=eb90gqGYP9c" -o "witcher.mp4"

# Wednesday
yt-dlp -f "best[height<=720]" --download-sections "*0-10" "https://www.youtube.com/watch?v=Di310WS8zLk" -o "wednesday.mp4"

# Alternative: Use FFmpeg to trim existing videos
# ffmpeg -i input.mp4 -ss 00:00:00 -t 00:00:10 -c copy output.mp4

# Or use online tools:
# 1. https://www.kapwing.com/tools/trim-video
# 2. https://clideo.com/cut-video
# 3. https://online-video-cutter.com/

echo "Download videos and place them in the videos/ directory"
echo "Recommended: 5-10 second clips, 720p, MP4 format, under 5MB each"
