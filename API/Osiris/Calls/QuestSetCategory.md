
### Full Definitions

`call QuestSetCategory((STRING)_Quest, (STRING)_CategoryID)`

### Example(s)

```
IF
DialogEnded(SHA_NightsongPrison_NecroAndNightsong_500474d5-3855-9b12-29d1-b6e7645d7385, _)
AND
DB_GlobalFlag(SHA_NightsongPrison_Event_NightsongSentToMoonrise_685b9761-43b6-9004-8655-073096c62731)
THEN
QuestUpdate("SHA_Nightsong", "NightsongWithBalthazar");
QuestSetCategory("SHA_Nightsong", "BaldursGate");
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act2_SHA_Journal)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+QuestSetCategory)
