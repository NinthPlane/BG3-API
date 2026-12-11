### Description

Changes the desired `_MarkerID` Map Marker’s level that is set based on the input `_NewRegionID`.

### Further Information

This call only works on map markers that use a global object as a target that also switches levels.

### Full Definitions

`call MapMarkerChangeLevel((STRING)_MarkerID, (STRING)_NewRegionID)`

### Example(s)

```
IF
WentOnStage(_Elminster, 1)
AND
DB_CurrentLevel(_Level)
THEN
MapMarkerChangeLevel("GLO_Elminster", _Level);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+MapMarkerChangeLevel)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=MapMarkerChangeLevel)
- [Source](https://docs.baldursgate3.game/index.php?title=MapMarkerChangeLevel)
