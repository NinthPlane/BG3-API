### Description

Sets the subregion in which the character now is, for purposes of savegames, minimap header, etc.

Parameters:

- `_Character`: Character whose subregion to update
- `_SubRegionID`: Translated key string name of the subregion’s name.
- `_ShowNotification`: If **1**, this will cause a banner with the name to appear.

### Further Information

Does nothing for NPC’s because it doesn’t matter in what subregion they are.

### Full Definitions

`call SetSubRegionName((CHARACTER)_Character, (STRING)_SubRegionID, (INTEGER)_ShowNotification)`

### Example(s)

```
PROC
PROC_Subregion_Entered(_Character, _Trigger)
AND
DB_SubregionMarker(_Trigger, _Message, _Marker, _)
THEN
SetSubRegionName(_Character, _Message, 1);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetSubRegionName)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetSubRegionName)
- [Source](https://docs.baldursgate3.game/index.php?title=SetSubRegionName)
