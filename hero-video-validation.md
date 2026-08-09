# Hero video validation

## Media mapping

The supplied `Hero1.mp4` is used on the landing-page Home hero, `Herocontact.mp4` is used on the Contact hero, and `Heroroom.mp4` is used on the Rooms intro hero. `Wedding.mp4` is used on Weddings & Events, and `RestaurantandBar.mp4` is used on Restaurant & Bar. Each video is H.264 MP4. Video heroes now start on a dark surface without the previous still image as a poster.

## Visual checks

The Home, Rooms, and Contact routes were captured at 1280 × 720 and 407 × 720. The captured frames show the new moving-image layers in the requested locations: the Home exterior scene, the Rooms interior scene, and the Contact reception scene. Text remains readable through the existing tonal overlays, and the narrow viewport keeps the hero copy within the frame without horizontal overflow.

The videos are configured for muted autoplay, looping, inline playback, and automatic preload. When a browser reports reduced motion or a video fails to load, the hero remains a dark surface rather than revealing the previous still image.

## Network checks

The three managed MP4 paths returned HTTP 200 with `video/mp4` content types and the expected uploaded byte sizes. The production TypeScript and build checks passed before the final visual pass.

## Final route captures

After individual route captures, Weddings & Events displayed the supplied wedding-reception video and Contact displayed the supplied hotel-reception video. The earlier black capture was the first-frame loading interval; it contained no previous still image. The no-poster requirement is preserved: hero media starts on a dark surface, then displays the video once its first frame is available.

The final individual captures also showed the Wedding and Restaurant & Bar videos after the fast-start uploads were cached. Both now display their supplied moving footage in the hero layer without the prior static reference images.

All five final fast-start MP4 URLs returned HTTP 200 with `video/mp4` content types, and the Home, Rooms, Restaurant & Bar, Weddings & Events, and Contact routes returned HTTP 200. The browser console showed no client exceptions in the final smoke check.
