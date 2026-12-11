### Description

Makes the game camera for the user controlling `_Character` move along `_Spline`. The screen will start black and fade in during `_FadeTime` seconds when the spline starts, and fade out again over the same period before the end of the spline. If `_HideUI` is **1**, the hotbar and other UI elements will be hidden while the camera is active. If `_Freeze` is **1**, the character gets story-frozen while the camera spline is active. `_StartIndex` specifies the index of the spline at which the camera should start.

The camera will move along the spline until it reaches the end of the spline, unless it is a looping spline.

### Further Information

If you specify ***NULL*** as `_Character`, the camera spline will be activated for all player characters.

### Full Definitions

`call StartCameraSpline((SPLINE)_Spline, (CHARACTER)_Character, (REAL)_FadeTime, (INTEGER)_HideUI, (INTEGER)_Freeze, (INTEGER)_StartIndex)`

### See Also

- [StopCameraSpline](StopCameraSpline.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StartCameraSpline)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=StartCameraSpline)
- [Source](https://docs.baldursgate3.game/index.php?title=StartCameraSpline)
