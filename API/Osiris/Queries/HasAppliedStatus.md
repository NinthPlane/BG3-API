### Description

Returns whether `_Status` has been applied to `_Target`. `_Target` may or may not yet actually be under its influence.

### Further Information

[HasActiveStatus](HasActiveStatus.md) should be used in most cases rather than this one since it will return the status that is active.

### Full Definitions

`query HasAppliedStatus((GUIDSTRING)_Target, (STRING)_Status, [out](INTEGER)_Bool)`

### See Also

- [HasActiveStatus](HasActiveStatus.md)
- [HasActiveStatusWithGroup](HasActiveStatusWithGroup.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+HasAppliedStatus)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=HasAppliedStatus)
- [Source](https://docs.baldursgate3.game/index.php?title=HasAppliedStatus)
