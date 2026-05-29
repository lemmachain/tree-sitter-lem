# tree-sitter-lem — Tree-sitter Grammar TODO

> Tree-sitter grammar for Lem — enables syntax highlighting across editors

## Grammar
- [ ] Full grammar based on LANGUAGE_SPEC.md section 29 (EBNF)
- [ ] Program, declarations (contract, token, interface, trait, library)
- [ ] Import statements
- [ ] State blocks, config blocks, metadata blocks
- [ ] Functions (visibility, mutability, params, return types, generics)
- [ ] Modifiers and annotations (@onlyOwner, #[onTransfer], etc.)
- [ ] Expressions (arithmetic, comparison, logical, ternary, null-coalescing)
- [ ] Statements (let, if, match, for, while, loop, return, emit, assert, revert)
- [ ] Types (primitives, composites, function types, aliases)
- [ ] Literals (int, float, string, bool, address, bytes, unit literals)
- [ ] Pattern matching (match arms, destructuring, guards)

## Queries
- [ ] highlights.scm — syntax highlighting
- [ ] injections.scm
- [ ] locals.scm — scope tracking

## Bindings
- [ ] Node.js binding
- [ ] Rust binding

## Testing
- [ ] Corpus test cases for all grammar rules
- [ ] Example .lem files parse correctly

## Integration
- [ ] Submit to GitHub Linguist for .lem syntax highlighting on GitHub
- [ ] Works with Neovim, Helix, and other tree-sitter editors
