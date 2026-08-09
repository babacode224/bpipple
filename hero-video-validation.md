# Hero video validation

## Media mapping

The supplied `Hero1.mp4` is used on the landing-page Home hero, `Herocontact.mp4` is used on the Contact hero, and `Heroroom.mp4` is used on the Rooms intro hero. Each video is H.264 MP4 and is paired with the original supplied hero image as its poster and failure fallback.

## Visual checks

The Home, Rooms, and Contact routes were captured at 1280 × 720 and 407 × 720. The captured frames show the new moving-image layers in the requested locations: the Home exterior scene, the Rooms interior scene, and the Contact reception scene. Text remains readable through the existing tonal overlays, and the narrow viewport keeps the hero copy within the frame without horizontal overflow.

The videos are configured for muted autoplay, looping, inline playback, and metadata preload. When a browser reports reduced motion, the video layer is hidden and the supplied poster image is shown instead. If a video fails to load, the React fallback state reveals the same poster image.

## Network checks

The three managed MP4 paths returned HTTP 200 with `video/mp4` content types and the expected uploaded byte sizes. The production TypeScript and build checks passed before the final visual pass.
