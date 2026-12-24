

export function applyFilters(students,searchByName, searchByEmail) {
    searchByName = searchByName.trim().toLowerCase();
    searchByEmail = searchByEmail.trim().toLowerCase();

    return students.filter((s) => {
        const matchesName = s.name.toLowerCase().includes(searchByName);

        const matchesEmail =
            searchByEmail === "all" ||
            s.email.toLowerCase().endsWith(searchByEmail);

        return matchesName && matchesEmail;
    });
}

export function sortStudents(filteredStudents, sortTerm) {

    let sortedStudents = [...filteredStudents];

    if (sortTerm === 'asc') {
        sortedStudents.sort((a, b) =>
            a.name.localeCompare(b.name)
        );
    }
    else if (sortTerm === 'desc') {
        sortedStudents.sort((a, b) =>
            b.name.localeCompare(a.name)
        );
    }

    return sortedStudents;
}