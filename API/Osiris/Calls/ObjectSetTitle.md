### Description

Set the title of `_Object` to `_LocalizedTextKey` that is defined in the **Translated Strings Editor**.

### Full Definitions

`call ObjectSetTitle((GUIDSTRING)_Object, (STRING)_LocalizedTextKey)`

### Example(s)

```
IF
FlagSet(_State_AfterCeremony, _, _)
THEN
SetFlag((FLAG)_State_GortashBecameArchduke);
ObjectSetTitle(_Gortash, "GortashAfterCeremony");
```

### See Also

- [ObjectGetTitle](../Queries/ObjectGetTitle.md)
- [ObjectSetTitleHidden](ObjectSetTitleHidden.md)
- [SetStoryDisplayName](SetStoryDisplayName.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ObjectSetTitle)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ObjectSetTitle)
- [Source](https://docs.baldursgate3.game/index.php?title=ObjectSetTitle)
