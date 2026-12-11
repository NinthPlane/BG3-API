### Description

If a custom book with the identifier `_Bookname` does not yet exist, this call internally creates a new "custom book" with that identifier.

Next, it adds the text associated with the translated string key `_Entryname` after the existing text in `_Bookname` (if any).

### Further Information

`_Bookname` is an arbitrary identifier of your choice. It does not have to correspond to any in-game item or translated string.

If you try to add the same translated string key multiple times to the same book, nothing will happen after the first time.

### Full Definitions

`call AddEntryToCustomBook((STRING)_Bookname, (STRING)_Entryname)`

### Example(s)

```
IF
FlagSet(_State_DisguisedJournalIllusionDropped, NULL_00000000-0000-0000-0000-000000000000, _)
AND
NOT DB_Book_CustomAdded("FurnaceSearch_ForgeManual", "FurnaceSearch_RealDrowJournal")
THEN
DB_Book_CustomAdded("FurnaceSearch_ForgeManual", "FurnaceSearch_RealDrowJournal");
AddEntryToCustomBook("FurnaceSearch_ForgeManual", "FurnaceSearch_RealDrowJournal");
```

### See Also

- [RemoveEntryFromCustomBook](RemoveEntryFromCustomBook.md)
- [OpenCustomBookUI](OpenCustomBookUI.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+AddEntryToCustomBook)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=AddEntryToCustomBook)
- [Source](https://docs.baldursgate3.game/index.php?title=AddEntryToCustomBook)
