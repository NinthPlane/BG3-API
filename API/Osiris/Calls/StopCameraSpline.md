### Description

Aborts the camera spline `_Spline` for `_Character` if it was previously started using [StartCameraSpline](StartCameraSpline.md).

### Further Information

- If you specify ***NULL*** as `_Character`, the camera spline will be stopped for all player characters.
- This call is only necessary if you wish to abort a camera spline prematurely, or if you want to stop a looping camera spline.
- The fade out would be the same as it was defined in [StartCameraSpline](StartCameraSpline.md).

### Full Definitions

`call StopCameraSpline((SPLINE)_Spline, (CHARACTER)_Character)`

### See Also

- [StartCameraSpline](StartCameraSpline.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+StopCameraSpline)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=StopCameraSpline)
- [Source](https://docs.baldursgate3.game/index.php?title=StopCameraSpline)
