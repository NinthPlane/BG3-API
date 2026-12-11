
### Full Definitions

`query QuestUpdateIsUnlocked((CHARACTER)_Character, (STRING)_Quest, (STRING)_Update, [out](INTEGER)_Bool)`

### Example(s)

```
QRY
QRY_LOW_Guildhall_Journal_JaheiraBlocksQuestUpdates()
AND
DB_Avatars(_Player)
AND
QuestUpdateIsUnlocked(_Player, "LOW_Guildhall", "HelpJaheiraFindMinsc", 1)
AND
QuestUpdateIsUnlocked(_Player, "LOW_Guildhall", "JaheiraLeftWhileRescueingMinsc", 0)
THEN
DB_NOOP(1);
```
[Source](https://bg3.norbyte.dev/search?iid=Script.GustavDev.Act3_GLO_Guildhall_Journal)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+QuestUpdateIsUnlocked)
