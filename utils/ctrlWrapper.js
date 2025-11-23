
const ctrlWrapper = (ctrl) => {
    const func = (req, res, next) => {
        ctrl(req, res, next).catch(next);
    }
    return func;
}

module.exports = ctrlWrapper