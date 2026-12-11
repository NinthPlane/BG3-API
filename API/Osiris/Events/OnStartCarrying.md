### Description

Fires an event if the `_CarriedObject` is being carried by the `_Carrier` along with the position they get picked up from `_PickupPosX`, `_PickupPosY`, `_PickupPosZ`.

The `_CarriedObjectTemplate` and `_StoryActionID` is also returned as values.

### Further Information

Currently only used to check if a character is carrying an item or character to use as an improvised weapon that would be considered a crime.

### Full Definitions

`event OnStartCarrying((GUIDSTRING)_CarriedObject, (ROOT)_CarriedObjectTemplate, (GUIDSTRING)_Carrier, (INTEGER)_StoryActionID, (REAL)_PickupPosX, (REAL)_PickupPosY, (REAL)_PickupPosZ)`

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+OnStartCarrying)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=OnStartCarrying)
- [Source](https://docs.baldursgate3.game/index.php?title=OnStartCarrying)
