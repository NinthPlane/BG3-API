### Description

Show the game over dialog box.

**Parameters**

- `_Reason`: A translated string key of a message that indicates why the game is over.

### Further Information

When playing in honour mode, this also finalizes the save file.

If you call the overload without parameters, it uses a default reason.

### Full Definitions

`call ShowGameOverMenu((STRING)_Reason)`

`call ShowGameOverMenu()`

### Example(s)

```
// Show the game over dialog box using the default message
ShowGameOverMenu();
```

### See Also

- [GameEnd](GameEnd.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+ShowGameOverMenu)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=ShowGameOverMenu)
- [Source](https://docs.baldursgate3.game/index.php?title=ShowGameOverMenu)
