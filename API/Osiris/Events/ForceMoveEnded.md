
### Full Definitions

`event ForceMoveEnded((GUIDSTRING)_Source, (GUIDSTRING)_Target, (INTEGER)_StoryActionID)`

### Example(s)

```
IF
ForceMoveEnded(_, _ItemMimic, _)
AND
DB_Mimic_Moving((ITEM)_ItemMimic, _Mimic)
AND
DB_Mimic_TransformCausee(_Mimic, (CHARACTER)_Character)
THEN
DB_Mimic_NoSurprise(_ItemMimic,_Mimic);
PROC_GLO_Mimic_TransformCine(_Character,_Mimic);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.Gustav.GLO_Mimic)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ForceMoveEnded)
