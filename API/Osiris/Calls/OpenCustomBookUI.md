### Description

Opens a book UI for the player controlling `_Character` that shows the entries added to the custom book using [AddEntryToCustomBook](AddEntryToCustomBook.md) with name `_Bookname`.

### Further Information

If `_Character` is invalid or no entries have been added to `_Bookname` yet, nothing will happen.

### Full Definitions

`call OpenCustomBookUI((CHARACTER)_Character, (STRING)_Bookname)`

### Example(s)

```
IF
ObjectTimerFinished(_Player, "BaldursMouth_PrinterTimer")
THEN
OpenCustomBookUI((CHARACTER)_Player, "BaldursMouth_LoadedPaper");
```

### See Also

- [RemoveEntryFromCustomBook](RemoveEntryFromCustomBook.md)
- [AddEntryToCustomBook](AddEntryToCustomBook.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+OpenCustomBookUI)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=OpenCustomBookUI)
- [Source](https://docs.baldursgate3.game/index.php?title=OpenCustomBookUI)
