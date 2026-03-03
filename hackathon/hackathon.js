let listMovie = [
    {id : `M1`, title: `x-men` , director: `marvel`, genre: `Action`, year : `2003` , rating:`8.0`},
    {id : `M2`, title: `Parasite`, director: `BongJoonho` , genre: `Drama`, year:`2000`, rating:`9.0` },
    {id : `M3`, title: `x-men2`, director: `marvel`, genre:`Action`, year: `2005`, rating:`9.0`},
    {id : `M4`, title: `x-men3`, director: `marvel`, genre:`Action`, year:`2009`, rating: `9.0`},
    {id : `M5`, title: `spiderman`, director: `sony`, genre:`Love`, year: `2015`,rating :`7.0`},
];

let choice ;
let displayMenu = () => {
    choice = +prompt(`
        ----Menu tựa phim yêu thích---
        1-Khởi tạo watchlist 
        2-Thêm phim
        3-Xoá phim
        4-Hiển thị danh sách
        5-Cập nhật thông tin phim
        6-Tìm phim
        7-Lọc phim theo thể loại
        8-Tính điểm trung bình watchilist
        9-Sắp xếp wachlist theo năm phát hành
        10-Phân tích mức độ "cổ điển" vs "hiện đại" trong watchlist
        11- thoát
        `);
}; 
//case 1 khởi tạo 
const list = () =>{
    listMovie.forEach((element) => {
        console.log(`id: ${element.id}, title: ${element.title}, genre: ${element.genre}, year: ${element.year}, rating:${element.rating}`);
    });
}; 

//const 3: Xoá phim
const deleteMovie = () => {
    const searchName = prompt(`Nhập tên muốn xoá: `);
    const movie = listMovie.forEach((element) => {
        return element.title == searchName.trim().toLowerCase();
    });
    if(searchName == null || searchName == ""){
            alert(`Phim ${searchName} không có trong watchlist`)
        return;
    }else{
        let aggre = prompt(`Bạn muốn xoá phim ${searchName}`)
        confirm(`Xác nhận xoá phim`);
        
        if(aggre){
            listMovie.splice(movie,1)
            console.log(`Đã xoá phim ${movie.title} thành công!`)
        }else{
            console.log(`Đã huỷ thao tác xoá.`);
        };
    }
};

//const 4: hiển thị danh sách 
const menuMovie = () => {
    const searchMovie = listMovie.forEach((element) => {
        console.log(`id: ${element.id}, title: ${element.title}, genre: ${element.genre}, year: ${element.year}, rating:${element.rating}`);
    });
}; 

//const 5:Cập nhập thông tin: 
const updateMovie = () => {
    const searchMovie = prompt(`Tên phim cần được cập nhập thông tin: `);
    const movie = listMovie.forEach((element) => {
        return element.title == searchMovie.trim().toLowerCase();
    });
    if(searchMovie == null || searchMovie == ""){
        alert(`Phim ${searchMovie} không có trong watchlist !`)
        return;
    }
    let upRating = +prompt(`Cập nhập lại tỷ lệ đánh giá: `);
    let upGenre = prompt(`Cập nhập lại tags phim: `);

    if(upRating < 1.0 && upRating > 10.0 ){
        alert(`Điểm rating phải từ 1.0 -10.0 `)
        return;
    }

    if(upRating >= 1.0 && upRating <= 10.0 && !isNaN(upGenre)){
        listMovie[index].rating = upRating;
        listMovie[index].genre = upGenre;

        alert(`Đã cập nhập thành công phim: ${searchMovie}`);
        console.log(`Thông tin phim mới: 
            Tên: ${searchMovie}
            rating: ${listMovie[index].rating}
            genre: ${listMovie[index].genre}
            `)
    }

};

//case 6: TÌm phim: 
const seacrhName = () => {
    const findName = prompt(`Nhập tên phim cần tìm : `);
    const check = listMovie.find((element) => {
        return element.name == findName;
    });
    if( findName.trim() === ""){
        alert(`Không tìm thấy tên phim : ${findName}`)
    }else{
        alert(`Phim tìm thấy: ${listMovie.name} -Đạo diễn: ${listMovie.director} - Thể loại: ${listMovie.genre} - Năm: ${listMovie.year} - Rating: ${listMovie.rating}/10 `)
    }

    const findDirector = prompt(`Nhập tên đạo diễn tìm tên phim đó: `);
    
    const checkDirector = listMovie.find((element) => {
        return element.director == findDirector;
    });

    if( findDirector.trim() === ""){
    alert(`Không có phim nào của đạo diễn ${findDirector}`)
    return;
    }else{
        listMovie.forEach((element) => {
            console.log(`Danh sách các phim của ${element.director}
                -tên phim: ${element.title}
                -năm: ${element.year}
                -rating:${element.rating}
                `)
        });
    }
};

//case 8: tính điểmm trung bình






do {
    displayMenu();
    switch (choice) {
        case 1:
            list();
            break;
        case 2:
            
            break;
        case 3:
            deleteMovie();
            break;
        case 4:
            menuMovie();
            break;
        case 5:
            updateMovie();
            break;
        case 6:
            seacrhName();
            break;
        case 7:
            
            break;
        case 8:
            
            break;
        case 9:
            
            break;
        case 10:
            
            break;
        case 11:
            alert(`Cảm ơn vì đã sử dụng`)
            break;
    
        default:
            break;
    }

} while (choice !==11 );