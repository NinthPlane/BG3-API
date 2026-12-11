### Description

Calling `OpenReferencedBookUI` will show the book interface with TranslatedStringKey `_Bookname` to player `_Character`, as if they read it using book item `_BookGuid`

### Further Information

- `_Bookname` is the **Book ID** set in the **Use action** - **Book** on an item. The string is defined in the TranslatedStringKey editor.

### Full Definitions

`call OpenReferencedBookUI((CHARACTER)_Character, (STRING)_Bookname, (ITEM)_BookGuid)`

### Example(s)

```
IF
UseFinished(_Player, _Item, _)
AND
DB_AvailableDynamicLetters(_ID, _Item)
THEN
OpenReferencedBookUI(_Player, _ID, _Item);
```

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+OpenReferencedBookUI)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=OpenReferencedBookUI)
- [Source](https://docs.baldursgate3.game/index.php?title=OpenReferencedBookUI)
