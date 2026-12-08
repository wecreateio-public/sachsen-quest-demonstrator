// oxlint has no `no-restricted-syntax`; this keeps the former ESLint rule against comparing with undefined
const compareUndefined = {
  create(context) {
    return {
      BinaryExpression(node) {
        const undefinedSide = [node.left, node.right].some(
          (n) => n.type === 'Identifier' && n.name === 'undefined'
        );
        if (['==', '===', '!=', '!=='].includes(node.operator) && undefinedSide) {
          context.report({ node, message: 'Compare with == null / != null instead of undefined.' });
        }
      },
    };
  },
};

export default { meta: { name: 'web' }, rules: { 'no-undefined-compare': compareUndefined } };
