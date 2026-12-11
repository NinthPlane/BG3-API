### Description

Hides the Quest Message with `_MessageId`.

### Full Definitions

`call QuestMessageHide((STRING)_MessageId)`

### Example(s)

```
IF
FlagSet(_State_PartyMemberIsMindFlayer, _, _)
AND
DB_TadpoleReminderActive(1)
AND
DB_CrownTurn(_TurnCount)
AND
_TurnCount >= 4
THEN
NOT DB_TadpoleReminderActive(1);
QuestMessageHide("UseSupremeTadpoleID");
```

### See Also

- [QuestMessageShow](QuestMessageShow.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+QuestMessageHide)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=QuestMessageHide)
- [Source](https://docs.baldursgate3.game/index.php?title=QuestMessageHide)
