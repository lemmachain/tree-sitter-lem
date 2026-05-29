// Tree-sitter grammar for Lem
// TODO: implement full grammar based on LANGUAGE_SPEC.md EBNF
module.exports = grammar({
  name: 'lem',
  rules: {
    source_file: $ => repeat($._declaration),
    _declaration: $ => choice(
      $.contract_declaration,
      $.token_declaration,
      $.interface_declaration,
      $.import_statement,
    ),
    // TODO: implement all rules from LANGUAGE_SPEC.md section 29 (EBNF)
    contract_declaration: $ => seq('contract', $.identifier, '{', '}'),
    token_declaration: $ => seq('token', $.identifier, 'extends', $.identifier, '{', '}'),
    interface_declaration: $ => seq('interface', $.identifier, '{', '}'),
    import_statement: $ => seq('import', '{', $.identifier, '}', 'from', $.string),
    identifier: $ => /[a-zA-Z_][a-zA-Z0-9_]*/,
    string: $ => /"[^"]*"/,
  }
})
