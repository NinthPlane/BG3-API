### Description

Sent every time the camera travelling along a `_Spline` reach a node.

### Further Information

- `_Spline` is the UUID of the camera spline
- `_Character` is the controlled character of the client whose camera is moving
- `_Event`: In the editor, you can add a script event to a spline node. If one is filled in, it will be passed.
- `_Index` is the number of the node along the spline
- `_Last` is 1 if it is the last node (and the camera will thus stop) and 0 in every other case.

### Full Definitions

`event CameraReachedNode((SPLINE)_Spline, (CHARACTER)_Character, (STRING)_Event, (INTEGER)_Index, (INTEGER)_Last)`

### Example(s)

```
IF
CameraReachNode(_Spline,_Player,"OpenDoorSoTheCameraCanFlyThrough",_,_)
THEN
Open(S_My_Door);
```

### See Also

- [StartCameraSpline](../Calls/StartCameraSpline.md)
- [StopCameraSpline](../Calls/StopCameraSpline.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CameraReachedNode)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=CameraReachedNode)
- [Source](https://docs.baldursgate3.game/index.php?title=CameraReachedNode)
