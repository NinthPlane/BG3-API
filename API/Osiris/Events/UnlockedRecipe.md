### Description

Sent when a character unlocked a specific recipe.

### Full Definitions

`event UnlockedRecipe((CHARACTER)_Character, (STRING)_Recipe)`

### Example(s)

```
IF
UnlockedRecipe(_Player, "ALCH_Potion_Antidote_Mugwort")
AND
QuestUpdateIsUnlocked(_Player, "GLO_Tadpole", "PoisonedByApprentice", 1)
THEN
QuestUpdate("GLO_Tadpole", "LearnedCureDaleland");
```

### See Also

- [UnlockJournalRecipe](../Calls/UnlockJournalRecipe.md)
- [UnlockRecipe](../Calls/UnlockRecipe.md)
- [UnlockRecipes](../Calls/UnlockRecipes.md)
- [HasRecipeUnlocked](../Queries/HasRecipeUnlocked.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+UnlockedRecipe)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=UnlockedRecipe)
- [Source](https://docs.baldursgate3.game/index.php?title=UnlockedRecipe)
