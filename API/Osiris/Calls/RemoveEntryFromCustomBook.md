### Description

Removes the text associated with the translated string key `_Entryname` from the existing text of `_Bookname`.

### Further Information

If the custom book with identifier `_Bookname` does not exist, or the translated string key `_Entryname` has not yet been added to it, this call does nothing.

### Full Definitions

`call RemoveEntryFromCustomBook((STRING)_Bookname, (STRING)_Entryname)`

### Example(s)

```
IF
FlagSet(_Event_ClearPrinter, _, _)
THEN
AddEntryToCustomBook("BaldursMouth_LoadedPaper", "BaldursMouth_FinishedBlock");
RemoveEntryFromCustomBook("BaldursMouth_LoadedPaper", "BaldursMouth_PartySlandered");
```

### See Also

- [OpenCustomBookUI](OpenCustomBookUI.md)
- [AddEntryToCustomBook](AddEntryToCustomBook.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+RemoveEntryFromCustomBook)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=RemoveEntryFromCustomBook)
- [Source](https://docs.baldursgate3.game/index.php?title=RemoveEntryFromCustomBook)
