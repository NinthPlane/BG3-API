### Description

Set the name of an `_Item` to the known or unknown variant depending on `_Bool`.

- `_Item`: the item should have filled the Display Name (known) and Display Name Unknown (unknown state, default if the field is filled).
- `_Bool`: 0 sets make the item use the Display Name Unknown name. 1 sets the item to use Display Name.

### Further Information

Display Name and Display Name Unknown are Item’s fields on the sidebar.

### Full Definitions

`call SetKnown((ITEM)_Item, (INTEGER)_Bool)`

### Example(s)

```
//Debug command to set the item to known.
IF
TextEvent("SetKnown")
THEN
SetKnown(_Map_Tableaux, 1);

//Debug command to set the item to unknown.
IF
TextEvent("SetUnknown")
THEN
SetKnown(_Map_Tableaux, 0);
```

### See Also

- [SetStoryDisplayName](SetStoryDisplayName.md)
- [GetDisplayName](../Queries/GetDisplayName.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+SetKnown)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=SetKnown)
- [Source](https://docs.baldursgate3.game/index.php?title=SetKnown)
