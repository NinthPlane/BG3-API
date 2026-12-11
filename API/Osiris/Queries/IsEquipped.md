
### Full Definitions

`query IsEquipped((ITEM)_Item, [out](INTEGER)_Bool)`

### Example(s)

```
IF
FlagSet(LOW_BlushingMermaid_State_HagMasksControlWearers_17fe9c38-dcb6-45f4-912d-bb0d11553d91, _, _)
AND
DB_HAG_Hagmasks(_Mask, _Helper)
AND
GetOwner(_Mask, _Character)
AND
DB_Players(_Character)
AND
IsEquipped(_Mask, 1)
AND
QRY_GLO_HagMasks_GetStatus(_Character)
AND
DB_QRYRTN_GLO_HagMasks_GetStatus(_Status)
THEN
PROC_HAG_HagMask_SwitchStatusTo(_Character, _Status, _Mask);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.GLO_HagMasks_PostEA)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+IsEquipped)
