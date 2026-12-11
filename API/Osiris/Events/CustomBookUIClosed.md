
### Full Definitions

`event CustomBookUIClosed((CHARACTER)_Character, (STRING)_BookName)`

### Example(s)

```
IF
CustomBookUIClosed(_Player,_BookID)
AND
DB_Players((CHARACTER)_Player)
AND
NOT DB_Achievements_Completed("BG3_Quest43",_Player)
THEN
PROC_Achievements_BG3_Quest43_AddReadBook(_Player,_BookID);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.GLO_Achievements_Gustav)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+CustomBookUIClosed)
