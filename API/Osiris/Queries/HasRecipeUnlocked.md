### Description

Returns whether the party to which character `_Character` belongs has the recipe with ID `_RecipeID` unlocked.

### Further Information

**Success/Failure**: Fails if `_Character` does not exist, or if it's not in a party.

### Full Definitions

`query HasRecipeUnlocked((CHARACTER)_Character, (STRING)_RecipeID, [out](INTEGER)_Bool)`

### Example(s)

```
IF
QuestUpdateUnlocked(_Player, "GLO_Tadpole", "PoisonedByApprentice")
AND
HasRecipeUnlocked(_Player, "ALCH_Potion_Antidote_Mugwort", 1)
THEN
QuestUpdate("GLO_Tadpole", "LearnedCureDaleland");
```

### See Also

- [UnlockedRecipe](../Events/UnlockedRecipe.md)
- [UnlockRecipe](../Calls/UnlockRecipe.md)
- [UnlockRecipes](../Calls/UnlockRecipes.md)
- [UnlockJournalRecipe](../Calls/UnlockJournalRecipe.md)

### Links

- [BG3 Search Engine](https://bg3.norbyte.dev/search?q=type%3Aosiris+HasRecipeUnlocked)
- [BG3 Modding Wiki](https://docs.baldursgate3.game/index.php?title=HasRecipeUnlocked)
- [Source](https://docs.baldursgate3.game/index.php?title=HasRecipeUnlocked)
