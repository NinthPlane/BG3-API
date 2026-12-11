### Description

Use this to unlock a recipe for a character and choose whether to show a notification or not.

### Full Definitions

`call UnlockRecipe((CHARACTER)_Character, (STRING)_RecipeID, (INTEGER)_ShowNotification)`

### Example(s)

```
PROC
PROC_FlagReactionAfterDialog(_Player, _LearnedAlchemyStashLocation)
THEN
PROC_GlobalSetFlagAndCache(_Knows_AlchemyStashLocation);
UnlockRecipe((CHARACTER)_Player, "ALCH_Poison_UNI_Brewer", 1);
```

### See Also

- [UnlockedRecipe](../Events/UnlockedRecipe.md)
- [UnlockJournalRecipe](UnlockJournalRecipe.md)
- [UnlockRecipes](UnlockRecipes.md)
- [HasRecipeUnlocked](../Queries/HasRecipeUnlocked.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+UnlockRecipe)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=UnlockRecipe)
- [Source](https://docs.baldursgate3.game/index.php?title=UnlockRecipe)
