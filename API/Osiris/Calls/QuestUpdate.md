
### Full Definitions

`call QuestUpdate((CHARACTER)_Character, (STRING)_QuestID, (STRING)_StateID)`

`call QuestUpdate((STRING)_QuestID, (STRING)_StateID)`

### Example(s)

```
IF
DB_ORI_DarkUrge((CHARACTER)_DarkUrge)
AND
NOT DB_ActiveLevel("TUT_Avernus_C")
THEN
QuestUpdate(_DarkUrge, "ORI_Avatar_DarkUrge", "Start");
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.GLO_Origin_DarkUrge)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+QuestUpdate)
