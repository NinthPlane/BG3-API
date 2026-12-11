### Description

Clear a tag that was set in a dialog

Parameters:

- `_Target`: the entity on which to clear the tag
- `_Tag`: the tag to clear

### Further Information

In BG3, tags set from different subsystems are stored separately, so the regular call [ClearTag](ClearTag.md) call does not work for tags set in dialogues (you can normally only clear them via a dialogue). This call was added mainly for savegame patching, to fix cases where a tag had been wrongly set in a dialogue.

### Full Definitions

`call ClearDialogTag((GUIDSTRING)_Target, (TAG)_Tag)`

### See Also

- [ClearTag](ClearTag.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ClearDialogTag)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ClearDialogTag)
- [Source](https://docs.baldursgate3.game/index.php?title=ClearDialogTag)
