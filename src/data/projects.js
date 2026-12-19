
export const projects = {
  // =========================================
  // 01 — HRIS
  // =========================================
  hris: {
    id: 'hris',
    number: '01',
    name: 'HRIS',
    coverImage: '/assets/img/projects/hris.png',

    category: 'Sistem Informasi SDM',

    subtitle:
      'Aplikasi informasi sumber daya manusia untuk pengelolaan data dan administrasi karyawan.',

    description:
      'HRIS merupakan aplikasi web untuk membantu pengelolaan informasi karyawan, absensi, pengajuan cuti, penggajian, dan administrasi kepegawaian. Aplikasi dikembangkan menggunakan PHP Native, MySQL, dan Bootstrap.',

    technologies: ['PHP Native', 'MySQL', 'Bootstrap',],

    preview: 'preview-hris',
    previewUrl: '/preweb/hris',
    githubUrl: 'https://github.com/revaldyramadhanidev/hris_app',
    status: 'Aplikasi Web',

    features: [
      {
        icon: 'bi-person-lock',
        title: 'Dashboard Multi Role',
        description:
          'Pemisahan akses untuk Superadmin, HRD, Manager, dan Karyawan.',
      },
      {
        icon: 'bi-people',
        title: 'Manajemen Karyawan',
        description:
          'Pengelolaan data dan informasi karyawan serta jabatan.',
      },
      {
        icon: 'bi-qr-code-scan',
        title: 'Absensi QR Code',
        description:
          'Pencatatan kehadiran karyawan melalui fitur QR Code dan pemantauan absensi.',
      },
      {
        icon: 'bi-calendar-check',
        title: 'Manajemen Cuti',
        description:
          'Pengajuan cuti karyawan dan proses persetujuan oleh pihak terkait.',
      },
      {
        icon: 'bi-cash-stack',
        title: 'Penggajian',
        description:
          'Pengelolaan informasi gaji dan penyajian slip gaji karyawan.',
      },
      {
        icon: 'bi-clipboard-data',
        title: 'Laporan dan Aktivitas',
        description:
          'Ringkasan dashboard, notifikasi, dan log aktivitas aplikasi.',
      },
    ],

    roles: [
      {
        name: 'Superadmin',
        description:
          'Mengelola pengguna, memantau sistem, dan mengakses informasi utama aplikasi.',
      },
      {
        name: 'HRD',
        description:
          'Mengelola data karyawan, absensi, cuti, dan penggajian.',
      },
      {
        name: 'Manager',
        description:
          'Mengakses informasi dan fungsi sesuai hak akses manager.',
      },
      {
        name: 'Karyawan',
        description:
          'Mengakses informasi pribadi, absensi, dan pengajuan cuti.',
      },
    ],

    challenge:
      'Fokus pengembangan adalah mengintegrasikan data karyawan, absensi, cuti, dan penggajian dalam satu sistem serta membagi hak akses berdasarkan peran pengguna.',

    translations: {
      en: {
        name: 'HRIS',
        category: 'Human Resource Information System',
        subtitle:
          'A human resource information system for managing employee data and administration.',
        description:
          'HRIS is a web application designed to manage employee information, attendance, leave requests, payroll, and personnel administration. The application was developed using PHP Native, MySQL, and Bootstrap.',
        status: 'Web Application',

        features: [
          {
            title: 'Multi-Role Dashboard',
            description:
              'Separate access for Superadmin, HRD, Manager, and Employee roles.',
          },
          {
            title: 'Employee Management',
            description:
              'Management of employee information and job positions.',
          },
          {
            title: 'QR Code Attendance',
            description:
              'Employee attendance recording through QR Code scanning and attendance monitoring.',
          },
          {
            title: 'Leave Management',
            description:
              'Employee leave requests and approval processes by authorized personnel.',
          },
          {
            title: 'Payroll Management',
            description:
              'Salary information management and employee payslip generation.',
          },
          {
            title: 'Reports and Activities',
            description:
              'Dashboard summaries, notifications, and application activity logs.',
          },
        ],

        roles: [
          {
            name: 'Superadmin',
            description:
              'Manages users, monitors the system, and accesses the main application information.',
          },
          {
            name: 'HRD',
            description:
              'Manages employee data, attendance, leave requests, and payroll.',
          },
          {
            name: 'Manager',
            description:
              'Accesses information and functions according to manager permissions.',
          },
          {
            name: 'Employee',
            description:
              'Accesses personal information, attendance records, and leave requests.',
          },
        ],

        challenge:
          'The main development focus was integrating employee data, attendance, leave requests, and payroll into one system while managing access permissions based on user roles.',
      },
    },
  },

  // =========================================
  // 02 — SISTEM KEUANGAN
  // =========================================
  'sistem-keuangan': {
    id: 'sistem-keuangan',
    number: '02',
    name: 'Sistem Keuangan',
    coverImage: '/assets/img/projects/sistem-keuangan.png',

    category: 'Sistem Manajemen Keuangan',

    subtitle:
      'Aplikasi pencatatan transaksi dan pelaporan keuangan berbasis web.',

    description:
      'Sistem Keuangan merupakan aplikasi web untuk membantu pencatatan transaksi, pengelolaan kategori, anggaran, dan penyajian laporan keuangan.',

    technologies: ['PHP Native', 'MySQL', 'Bootstrap', 'Chart.js'],

    preview: 'preview-keuangan',
    previewUrl: '/preweb/sistem-keuangan',
    githubUrl: 'https://github.com/revaldyramadhanidev/sistem-keuangan',
    status: 'Aplikasi Web',

    features: [
      {
        icon: 'bi-person-lock',
        title: 'Login Multi Role',
        description:
          'Pemisahan akses pengguna Admin dan User.',
      },
      {
        icon: 'bi-arrow-left-right',
        title: 'Manajemen Transaksi',
        description:
          'Pencatatan, pengelolaan, dan pemantauan transaksi keuangan.',
      },
      {
        icon: 'bi-tags',
        title: 'Kategori Transaksi',
        description:
          'Pengelompokan transaksi berdasarkan kategori yang digunakan.',
      },
      {
        icon: 'bi-wallet2',
        title: 'Pengelolaan Anggaran',
        description:
          'Pengelolaan anggaran untuk membantu pemantauan keuangan.',
      },
      {
        icon: 'bi-bar-chart-line',
        title: 'Laporan Keuangan',
        description:
          'Penyajian informasi transaksi dan laporan keuangan.',
      },
      {
        icon: 'bi-file-earmark-arrow-down',
        title: 'Ekspor Laporan',
        description:
          'Fitur ekspor laporan keuangan ke format PDF dan Excel.',
      },
    ],

    roles: [
      {
        name: 'Admin',
        description:
          'Mengelola data pengguna serta memantau informasi keuangan aplikasi.',
      },
      {
        name: 'Pengguna',
        description:
          'Mengelola transaksi dan mengakses fitur keuangan sesuai hak aksesnya.',
      },
    ],

    challenge:
      'Fokus pengembangan adalah mengelola pencatatan transaksi secara terstruktur serta menyajikan informasi keuangan yang mudah dipantau melalui laporan.',

    translations: {
      en: {
        name: 'Financial Management System',
        category: 'Financial Management System',
        subtitle:
          'A web-based application for financial transaction recording and reporting.',
        description:
          'The Financial Management System is a web application designed to manage financial transactions, categories, budgets, and financial reports.',
        status: 'Web Application',

        features: [
          {
            title: 'Multi-Role Login',
            description:
              'Separate access for Admin and User accounts.',
          },
          {
            title: 'Transaction Management',
            description:
              'Recording, managing, and monitoring financial transactions.',
          },
          {
            title: 'Transaction Categories',
            description:
              'Organizing transactions based on their assigned categories.',
          },
          {
            title: 'Budget Management',
            description:
              'Managing budgets to support financial monitoring.',
          },
          {
            title: 'Financial Reports',
            description:
              'Presenting transaction information and financial reports.',
          },
          {
            title: 'Report Export',
            description:
              'Exporting financial reports in PDF and Excel formats.',
          },
        ],

        roles: [
          {
            name: 'Admin',
            description:
              'Manages user data and monitors the financial information in the application.',
          },
          {
            name: 'User',
            description:
              'Manages transactions and accesses financial features according to assigned permissions.',
          },
        ],

        challenge:
          'The main development focus was organizing financial transaction records and presenting information in structured, easy-to-monitor reports.',
      },
    },
  },

  // =========================================
  // 03 — TALENTTRACK
  // =========================================
  talenttrack: {
    id: 'talenttrack',
    number: '03',
    name: 'TalentTrack',
    coverImage: '/assets/img/projects/talenttrack.png',

    category: 'Sistem Manajemen Rekrutmen',

    subtitle:
      'Sistem rekrutmen karyawan berbasis web menggunakan PHP Native, MySQL, dan Bootstrap.',

    description:
      'TalentTrack adalah aplikasi web yang dibuat untuk membantu proses rekrutmen karyawan, mulai dari pengelolaan lowongan, data pelamar, lamaran masuk, penjadwalan interview, hingga hasil seleksi.',

    technologies: ['PHP Native', 'MySQL', 'Bootstrap',],

    preview: 'preview-talenttrack',
    previewUrl: '/preweb/talenttrack',

    githubUrl:
      'https://github.com/revaldyramadhanidev/TalentTrack',

    status: 'Aplikasi Web',

    features: [
      {
        icon: 'bi-person-lock',
        title: 'Login Multi Role',
        description:
          'Admin dan pelamar memiliki halaman serta hak akses yang berbeda.',
      },
      {
        icon: 'bi-briefcase',
        title: 'Manajemen Lowongan',
        description:
          'Admin dapat menambah, melihat, dan menghapus data lowongan pekerjaan.',
      },
      {
        icon: 'bi-file-earmark-pdf',
        title: 'Unggah CV',
        description:
          'Pelamar dapat melengkapi profil dan mengunggah CV dalam format PDF.',
      },
      {
        icon: 'bi-send',
        title: 'Lamaran Pekerjaan',
        description:
          'Pelamar dapat mengajukan lamaran pada lowongan aktif dan melihat status lamaran.',
      },
      {
        icon: 'bi-calendar-check',
        title: 'Interview',
        description:
          'Admin dapat mengatur jadwal interview berdasarkan lamaran yang masuk.',
      },
      {
        icon: 'bi-clipboard-check',
        title: 'Hasil Seleksi',
        description:
          'Admin dapat menentukan dan mengelola keputusan seleksi pelamar.',
      },
    ],

    roles: [
      {
        name: 'Admin',
        description:
          'Mengelola lowongan, data pelamar, lamaran, interview, dan hasil seleksi.',
      },
      {
        name: 'Pelamar',
        description:
          'Melihat lowongan, mengirim lamaran, mengunggah CV, dan memantau status lamaran.',
      },
    ],

    challenge:
      'Tantangan dalam project ini adalah membangun alur rekrutmen yang saling terhubung, mulai dari data pelamar dan lowongan hingga proses interview serta hasil seleksi. Sistem juga perlu membatasi akses berdasarkan role pengguna.',

    translations: {
      en: {
        name: 'TalentTrack',
        category: 'Recruitment Management System',
        subtitle:
          'A web-based employee recruitment system built with PHP Native, MySQL, and Bootstrap.',
        description:
          'TalentTrack is a web application designed to support the employee recruitment process, including job vacancy management, applicant records, job applications, interview scheduling, and recruitment results.',
        status: 'Web Application',

        features: [
          {
            title: 'Multi-Role Login',
            description:
              'Admins and applicants have separate pages and access permissions.',
          },
          {
            title: 'Job Vacancy Management',
            description:
              'Admins can create, view, and delete job vacancy records.',
          },
          {
            title: 'CV Upload',
            description:
              'Applicants can complete their profiles and upload CV files in PDF format.',
          },
          {
            title: 'Job Applications',
            description:
              'Applicants can apply for active vacancies and track their application status.',
          },
          {
            title: 'Interview Scheduling',
            description:
              'Admins can schedule interviews based on submitted applications.',
          },
          {
            title: 'Recruitment Results',
            description:
              'Admins can determine and manage applicant selection decisions.',
          },
        ],

        roles: [
          {
            name: 'Admin',
            description:
              'Manages job vacancies, applicant data, applications, interviews, and recruitment results.',
          },
          {
            name: 'Applicant',
            description:
              'Browses job vacancies, submits applications, uploads CVs, and tracks application status.',
          },
        ],

        challenge:
          'The main challenge was building an interconnected recruitment workflow, from job vacancies and applicant data to interview scheduling and selection results, while enforcing role-based access permissions.',
      },
    },
  },


  // =========================================
  // 04 — RESTO
  // =========================================
  resto: {
    id: 'resto',
    number: '04',
    name: 'Resto',
    coverImage: '/assets/img/projects/resto.png',

    category: 'Sistem Manajemen Restoran',

    subtitle:
      'Aplikasi web untuk pengelolaan menu, stok produk, pesanan, pembayaran, dan operasional restoran.',

    description:
      'Resto merupakan aplikasi web yang dikembangkan untuk membantu operasional restoran, mulai dari pengelolaan menu dan ketersediaan stok, pencatatan pesanan pelanggan, hingga proses billing dan konfirmasi pembayaran. Sistem juga menyediakan informasi transaksi melalui halaman laporan serta struk pembayaran.',

    technologies: [
      'PHP Native',
      'MySQL',
      'Bootstrap',
    ],

    preview: 'preview-resto',
    previewUrl: '/preweb/resto',
    githubUrl: 'https://github.com/revaldyramadhanidev/bildy-resto',
    status: 'Aplikasi Web',

    features: [
      {
        icon: 'bi-speedometer2',
        title: 'Dashboard Operasional',
        description:
          'Menampilkan ringkasan informasi operasional restoran untuk membantu pemantauan aktivitas.',
      },
      {
        icon: 'bi-box-seam',
        title: 'Manajemen Menu dan Stok',
        description:
          'Mengelola data menu, jumlah stok, serta status ketersediaan produk. Produk otomatis berstatus habis ketika stok mencapai nol.',
      },
      {
        icon: 'bi-receipt',
        title: 'Manajemen Pesanan',
        description:
          'Mengelola pesanan pelanggan, detail menu yang dipesan, informasi meja, dan catatan pesanan.',
      },
      {
        icon: 'bi-cash-stack',
        title: 'Billing dan Pembayaran',
        description:
          'Menghitung total pesanan, mengelola metode pembayaran, dan memproses konfirmasi pembayaran.',
      },
      {
        icon: 'bi-printer',
        title: 'Struk Pembayaran',
        description:
          'Menyajikan rincian transaksi dan informasi pembayaran dalam bentuk struk.',
      },
      {
        icon: 'bi-clipboard-data',
        title: 'Laporan Transaksi',
        description:
          'Menyediakan informasi transaksi untuk membantu pemantauan aktivitas operasional restoran.',
      },
    ],

    roles: [
      {
        name: 'Admin',
        description:
          'Mengelola menu, stok produk, pesanan, konfirmasi pembayaran, dan laporan operasional restoran.',
      },
      {
        name: 'Pelanggan',
        description:
          'Melihat menu dan melakukan pemesanan sesuai alur pemesanan yang tersedia.',
      },
    ],

    challenge:
      'Salah satu fokus pengembangan adalah menjaga konsistensi jumlah stok ketika pesanan diproses serta menghubungkan data pelanggan, detail pesanan, billing, dan konfirmasi pembayaran dalam satu alur transaksi.',

    translations: {
      en: {
        name: 'Resto',
        category: 'Restaurant Management System',

        subtitle:
          'A web application for managing restaurant menus, product inventory, orders, payments, and daily operations.',

        description:
          'Resto is a web application developed to support restaurant operations, including menu and stock management, customer orders, billing, and payment confirmation. The system also provides transaction information through reports and payment receipts.',

        status: 'Web Application',

        features: [
          {
            title: 'Operational Dashboard',
            description:
              'Displays restaurant operational summaries to support daily activity monitoring.',
          },
          {
            title: 'Menu and Inventory Management',
            description:
              'Manages menu records, stock quantities, and product availability. Products are automatically marked as out of stock when inventory reaches zero.',
          },
          {
            title: 'Order Management',
            description:
              'Manages customer orders, ordered menu details, table information, and order notes.',
          },
          {
            title: 'Billing and Payments',
            description:
              'Calculates order totals, manages payment methods, and processes payment confirmations.',
          },
          {
            title: 'Payment Receipts',
            description:
              'Displays transaction details and payment information in receipt format.',
          },
          {
            title: 'Transaction Reports',
            description:
              'Provides transaction information to support restaurant operational monitoring.',
          },
        ],

        roles: [
          {
            name: 'Admin',
            description:
              'Manages menus, product inventory, orders, payment confirmations, and restaurant operational reports.',
          },
          {
            name: 'Customer',
            description:
              'Browses available menus and places orders through the provided ordering workflow.',
          },
        ],

        challenge:
          'One of the main development focuses was maintaining consistent inventory quantities as orders are processed while connecting customer data, order details, billing, and payment confirmation in one transaction workflow.',
      },
    },
  },


  
  // =========================================
  // 05 — EDUGRADE
  // =========================================
  edugrade: {
    id: 'edugrade',
    number: '05',
    name: 'EduGrade',
    coverImage: '/assets/img/projects/edugrade.png',

    category: 'Sistem Penilaian Siswa',

    subtitle:
      'Aplikasi pengelolaan nilai siswa menggunakan PHP Native, MySQL, dan Bootstrap.',

    description:
      'EduGrade merupakan aplikasi web untuk membantu pengelolaan data siswa, data guru, input nilai, dan laporan hasil belajar. Aplikasi dirancang untuk memisahkan akses pengguna berdasarkan peran masing-masing.',

    technologies: ['PHP Native', 'MySQL', 'Bootstrap'],

    preview: 'preview-edugrade',
    previewUrl: '',
    githubUrl: '',
    status: 'Aplikasi Web',

    // Status pengembangan project
    developmentStatus: 'Dalam Pengembangan',

    features: [
      {
        icon: 'bi-person-lock',
        title: 'Login Multi Role',
        description:
          'Pemisahan akses untuk admin, guru, dan siswa.',
      },
      {
        icon: 'bi-people',
        title: 'Data Siswa',
        description:
          'Pengelolaan data siswa sebagai bagian dari administrasi akademik.',
      },
      {
        icon: 'bi-person-vcard',
        title: 'Data Guru',
        description:
          'Pengelolaan informasi guru yang menggunakan aplikasi.',
      },
      {
        icon: 'bi-pencil-square',
        title: 'Input Nilai',
        description:
          'Guru dapat memasukkan nilai siswa sesuai mata pelajaran dan kelas yang diajar.',
      },
      {
        icon: 'bi-calculator',
        title: 'Perhitungan Nilai',
        description:
          'Perhitungan nilai akhir berdasarkan komponen tugas, UTS, dan UAS.',
      },
      {
        icon: 'bi-file-earmark-bar-graph',
        title: 'Laporan Nilai',
        description:
          'Penyajian hasil penilaian siswa untuk membantu pemantauan hasil belajar.',
      },
    ],

    roles: [
      {
        name: 'Admin',
        description:
          'Mengelola data utama yang diperlukan untuk operasional aplikasi.',
      },
      {
        name: 'Guru',
        description:
          'Mengakses data kelas dan mata pelajaran serta melakukan input nilai.',
      },
      {
        name: 'Siswa',
        description:
          'Mengakses informasi nilai sesuai fitur yang disediakan aplikasi.',
      },
    ],

    challenge:
      'Salah satu fokus pengembangan adalah menghubungkan data pengguna, guru, siswa, kelas, dan nilai agar proses penilaian berjalan sesuai hak akses masing-masing.',

    translations: {
      en: {
        name: 'EduGrade',
        category: 'Student Grading System',
        subtitle:
          'A student grading management application built with PHP Native, MySQL, and Bootstrap.',
        description:
          'EduGrade is a web application designed to manage student records, teacher data, grade entry, and academic reports. The application separates user access according to their respective roles.',
        status: 'Web Application',

        developmentStatus: 'In Progress',

        features: [
          {
            title: 'Multi-Role Login',
            description:
              'Separate access for administrators, teachers, and students.',
          },
          {
            title: 'Student Management',
            description:
              'Management of student records as part of academic administration.',
          },
          {
            title: 'Teacher Management',
            description:
              'Management of information about teachers using the application.',
          },
          {
            title: 'Grade Entry',
            description:
              'Teachers can enter student grades based on subjects and assigned classes.',
          },
          {
            title: 'Grade Calculation',
            description:
              'Final grade calculation based on assignments, midterm exams, and final exams.',
          },
          {
            title: 'Grade Reports',
            description:
              'Presentation of student assessment results to support academic monitoring.',
          },
        ],

        roles: [
          {
            name: 'Admin',
            description:
              'Manages the main data required for application operations.',
          },
          {
            name: 'Teacher',
            description:
              'Accesses class and subject data and enters student grades.',
          },
          {
            name: 'Student',
            description:
              'Accesses grade information according to the features provided by the application.',
          },
        ],

        challenge:
          'One of the main development focuses was connecting user, teacher, student, class, and grade data to ensure that the assessment process follows the access permissions of each role.',
      },
    },
  },
}
