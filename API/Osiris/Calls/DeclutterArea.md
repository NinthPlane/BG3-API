### Description

Removes the items and characters from the area entity referenced, but leave the terrain.

Parameters:

- `_Entity` - The area itself to “declutter”, usually a trigger
- `_MoveAsideCharacters` - Integer - 0 means to remove the characters, 1 means to leave them there
- `_SendItemsToCamp` - Integer - 0 means to not move items to camp, 1 means to move them

### Further Information

Specifically for use to declutter an area defined by something such as a trigger. If you instead wish to declutter a level template, use [DeclutterLevelTemplate](DeclutterLevelTemplate.md).

Items sent to camp will go to your camp chest.

### Full Definitions

`call DeclutterArea((GUIDSTRING)_Entity, (INTEGER)_MoveAsideCharacters, (INTEGER)_SendItemsToCamp)`

### Example(s)

```
IF
FlagSet((FLAG)_Elfsong_PaymentDone, _, _)
AND
DB_Camp("SLUMS", _, _CampArea, _)
AND
NOT QRY_TriggerEvents_AnyPartyMemberInTrigger(_CampArea)
THEN
DeclutterArea(_CampArea,0,1);
NOT DB_MainCamp("CTY_Main_A","SLUMS");
DB_MainCamp("CTY_Main_A","ELFSONG");
```

### See Also

- [DeclutterLevelTemplate](DeclutterLevelTemplate.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+DeclutterArea)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=DeclutterArea)
- [Source](https://docs.baldursgate3.game/index.php?title=DeclutterArea)
