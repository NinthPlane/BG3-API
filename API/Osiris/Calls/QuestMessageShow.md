### Description

Shows the Quest Message.

**Parameters:**

- `_MessageId` - string ID that should be used later to interact with the quest message.
- `_LocalizedTextKey` - string key for a localized text

### Full Definitions

`call QuestMessageShow((STRING)_MessageId, (STRING)_LocalizedTextKey)`

### Example(s)

```
IF
ObjectTimerFinished(_CrownProxy, "SwitchToQuestMessage")
THEN
QuestMessageShow("UseSupremeTadpoleID", "UseSupremeTadpole");
```

### See Also

- [QuestMessageHide](QuestMessageHide.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+QuestMessageShow)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=QuestMessageShow)
- [Source](https://docs.baldursgate3.game/index.php?title=QuestMessageShow)
