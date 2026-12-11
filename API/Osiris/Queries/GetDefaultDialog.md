
### Full Definitions

`query GetDefaultDialog((CHARACTER)_Character, [out](DIALOGRESOURCE)_Dialog)`

### Example(s)

```
QRY
QRY_SelectDefaultDialog((GUIDSTRING)_Npc,(GUIDSTRING)_Player)
AND
IsCharacter(_Npc,1)
AND
GetDefaultDialog((CHARACTER)_Npc,_Dialog)
THEN
DB_SelectedDialog(_Dialog, _Npc, _Player);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.Shared.__PROC)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetDefaultDialog)
