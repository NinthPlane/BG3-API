### Description

If `_Show` is 1, then shows a map marker with ID `_MarkerID` to `_Character`.

If `_Show` is 0, then hides a map marker with ID `_MarkerID` to `_Character`.

### Full Definitions

`call ShowMapMarker((CHARACTER)_Character, (STRING)_MarkerID, (INTEGER)_Show)`

### Example(s)

```
IF
FlagSet((FLAG)_Event_AddOliversHouseToMap, _, _)
AND
DB_Avatars(_Player)
THEN
ShowMapMarker(_Player, "SCL_OliversHouse", 1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ShowMapMarker)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ShowMapMarker)
- [Source](https://docs.baldursgate3.game/index.php?title=ShowMapMarker)
