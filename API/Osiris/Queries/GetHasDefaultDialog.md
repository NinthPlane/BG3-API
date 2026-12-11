
### Full Definitions

`query GetHasDefaultDialog((CHARACTER)_Character, [out](INTEGER)_HasDefaultDialog)`

### Example(s)

```
QRY
QRY_GetHasDialogAny((CHARACTER)_NPC)
AND
DB_QRYRTN_GetHasDialogAny(0)
AND
GetHasDefaultDialog(_NPC,1)
THEN
NOT DB_QRYRTN_GetHasDialogAny(0);
DB_QRYRTN_GetHasDialogAny(1);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.Shared.QRY_Characters)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetHasDefaultDialog)
