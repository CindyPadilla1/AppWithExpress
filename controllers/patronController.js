const patrons = [
    { id: 1, name: 'Alice', checkedOutBooks: [1, 3] },
    { id: 2, name: 'Bob', checkedOutBooks: [] },
    { id: 3, name: 'Charlie', checkedOutBooks: [2] }
];
const books = [
    { id: 1, title: 'The Hobbit', author: 'J.R.R. Tolkien', checkedOut: true },
    { id: 2, title: '1984', author: 'George Orwell', checkedOut: false },
    { id: 3, title: 'Dune', author: 'Frank Herbert', checkedOut: true }
];

exports.listAllPatrons = (_req, res) => {
    res.render('patrons', {
        name: 'Library - Patrons',
        patrons
    });
};
exports.listOnePatron = (req, res) => {
    const patronId = parseInt(req.params.id);
    const patron = patrons.find(p => p.id === patronId);

    if (!patron) {
        return res.status(404).send('Patron not found');
    }

    const patronBooks = books.filter(b => patron.checkedOutBooks.includes(b.id));

    res.render('patronDetails', {
        title: `Library - ${patron.name}`,
        patron,
        patronBooks
    });
};

exports.showSummaryPatron = (_req, res) => {
    const total = patrons.length;
    const checkedOut = patrons.reduce((sum, p) => sum + p.checkedOutBooks.length, 0);
    const average = (checkedOut / total).toFixed(1);

    res.render('patronSummary', {
        title: 'Library - Patron Summary',
        total,
        checkedOut,
        average
    });
};

