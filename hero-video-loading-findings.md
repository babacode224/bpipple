# Hero video loading findings

Representative frames extracted at 0.5 seconds show that `Wedding.mp4` contains a visible wedding reception scene and `Herocontact.mp4` contains a visible hotel reception scene. Therefore, the black hero capture for those routes was caused by the browser screenshot timing before the video had produced its first frame, not by black source media.

The current implementation intentionally uses a dark surface while the first video frame loads and does not display the previous still image. The first frames of both `Wedding.mp4` and `RestaurantandBar.mp4` are visibly populated, so any black screenshot immediately after navigation is a browser capture timing state rather than black source media. Fast-start remuxed copies are now used in the app to shorten that interval while preserving the no-poster behavior.
