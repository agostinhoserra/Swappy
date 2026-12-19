# Swappy 4.2.3 — correção definitiva da posição dos poderes

Ponto de recuperação da versão publicada em 19 de dezembro de 2026.

## Correções

- A posição de uma peça especial criada é recalculada depois da queda da coluna.
- A animação de criação acompanha a peça especial até à sua posição final.
- Uma peça normal nunca pode receber a classe `power-born`.
- Os efeitos de brilho excessivo foram removidos das animações de criação.
- Cada poder mantém uma animação própria, mais curta e sem perda de contraste.
- Cache atualizado para `swappy-appshell-v4.2.3-20261218`.

## Validação

- 10 000 tabuleiros simulados.
- 28 711 reposicionamentos de poderes verificados.
- Invariantes verificadas: nenhuma animação de poder numa peça normal; nenhuma peça especial sem símbolo.

## Recuperação

- Estado anterior: branch `backup/pre-v4.2.3-power-position-fix`
- Esta versão: branch `backup/v4.2.3-power-position-fix`
