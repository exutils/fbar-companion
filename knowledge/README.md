# Knowledge base

Guidance rules that FBAR Companion folds into its review, compare and prepare prompts.
They remind the AI model to ask about things expats commonly miss.

Rules are plain text.
They never contain anyone's personal data, and they are not legal or tax advice.

## Suggesting a rule

You don't need to know git.

- **Easiest:** [open a rule suggestion](https://github.com/exutils/fbar-companion/issues/new?template=rule-suggestion.yml) and fill in the form.
- **If you know GitHub:** add or edit a file in `rules/` and open a pull request.

Good rules are short, specific, and phrased as something the model should ask or check.
Please link a source (FinCEN guidance, the Form 114 instructions) when you can.

## Rule format

One YAML file per rule in `rules/`, named after its `id`:

```yaml
id: signature-authority-children        # lowercase, hyphenated, matches the file name
category: Ownership                     # Ownership, Completeness, Account types, Thresholds, Valuation, ...
enabled_by_default: true                # whether new users get it switched on
applies_to: [review, compare, prepare]  # which prompts include it
text: >-
  The full rule, shown in the app's knowledge base screen.
short: >-
  A condensed version, folded into prompts. Keep it under about 120 characters.
```

## License

The rules in this folder are licensed under [CC BY 4.0](LICENSE).
