
### Full Definitions

`query GetBookID((ITEM)_Item, [out](STRING)_BookID)`

### Example(s)

```
IF
GameBookInterfaceClosed(_Book,_Player)
AND
DB_Players((CHARACTER)_Player)
AND
NOT DB_Achievements_Completed("BG3_Quest43",_Player)
AND
GetBookID(_Book,_BookID)
THEN
PROC_Achievements_BG3_Quest43_AddReadBook(_Player,_BookID);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.GLO_Achievements_Gustav)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+GetBookID)
