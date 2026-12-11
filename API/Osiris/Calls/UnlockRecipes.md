### Description

Use this to unlock a collection of recipes for a character.

### Full Definitions

`call UnlockRecipes((ITEM)_Item, (CHARACTER)_Character)`

### Example(s)

```
IF
GameBookInterfaceClosed(_Item, _Character)
THEN
UnlockRecipes(_Item, _Character);
```

### See Also

- [UnlockedRecipe](../Events/UnlockedRecipe.md)
- [UnlockRecipe](UnlockRecipe.md)
- [UnlockJournalRecipe](UnlockJournalRecipe.md)
- [HasRecipeUnlocked](../Queries/HasRecipeUnlocked.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+UnlockRecipes)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=UnlockRecipes)
- [Source](https://docs.baldursgate3.game/index.php?title=UnlockRecipes)
