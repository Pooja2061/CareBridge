-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1:3306
-- Generation Time: Dec 29, 2026 at 02:45 PM
-- Server version: 10.4.28-MariaDB
-- PHP Version: 8.1.17

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `carebridge`
--

-- --------------------------------------------------------

--
-- Table structure for table `admins`
--

CREATE TABLE `admins` (
  `admin_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `admins`
--

INSERT INTO `admins` (`admin_id`, `user_id`) VALUES
(1, 1);

-- --------------------------------------------------------

--
-- Table structure for table `bookings`
--

CREATE TABLE `bookings` (
  `booking_id` int(11) NOT NULL,
  `patient_id` int(11) NOT NULL,
  `dietitian_id` int(11) NOT NULL,
  `package_id` int(11) DEFAULT NULL,
  `booking_type` varchar(30) NOT NULL,
  `visit_mode` varchar(20) NOT NULL,
  `booking_date` datetime NOT NULL,
  `status` varchar(30) NOT NULL,
  `meeting_or_visit_details` varchar(255) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `bookings`
--

INSERT INTO `bookings` (`booking_id`, `patient_id`, `dietitian_id`, `package_id`, `booking_type`, `visit_mode`, `booking_date`, `status`, `meeting_or_visit_details`) VALUES
(1, 3, 1, NULL, 'counselling', 'clinic', '2026-12-24 14:01:00', 'cancelled', 'Clinic visit: CareBridge Clinic, Biratnagar'),
(2, 3, 1, NULL, 'counselling', 'clinic', '2026-12-24 14:01:00', 'cancelled', 'Clinic visit: CareBridge Clinic, Biratnagar'),
(3, 3, 1, NULL, 'counselling', 'clinic', '2026-12-24 14:01:00', 'cancelled', 'Clinic visit: CareBridge Clinic, Biratnagar'),
(4, 3, 1, NULL, 'counselling', 'clinic', '2026-12-24 14:01:00', 'confirmed', 'Clinic visit: CareBridge Clinic, Biratnagar');

-- --------------------------------------------------------

--
-- Table structure for table `dietitians`
--

CREATE TABLE `dietitians` (
  `dietitian_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `specialization` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `dietitians`
--

INSERT INTO `dietitians` (`dietitian_id`, `user_id`, `specialization`) VALUES
(1, 2, 'General Nutrition'),
(2, 7, 'PCOS, PCOD & Period Health');

-- --------------------------------------------------------

--
-- Table structure for table `packages`
--

CREATE TABLE `packages` (
  `package_id` int(11) NOT NULL,
  `dietitian_id` int(11) NOT NULL,
  `package_name` varchar(100) NOT NULL,
  `description` varchar(255) DEFAULT NULL,
  `duration` int(11) NOT NULL,
  `price` decimal(10,2) NOT NULL,
  `is_active` tinyint(1) NOT NULL DEFAULT 1
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `patients`
--

CREATE TABLE `patients` (
  `patient_id` int(11) NOT NULL,
  `user_id` int(11) NOT NULL,
  `contact_number` varchar(20) DEFAULT NULL,
  `district` varchar(100) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `patients`
--

INSERT INTO `patients` (`patient_id`, `user_id`, `contact_number`, `district`) VALUES
(1, 3, '9800000000', 'Morang'),
(3, 6, NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `payments`
--

CREATE TABLE `payments` (
  `payment_id` int(11) NOT NULL,
  `booking_id` int(11) NOT NULL,
  `amount` decimal(10,2) NOT NULL,
  `payment_status` varchar(30) NOT NULL,
  `transaction_ref` varchar(100) DEFAULT NULL,
  `payment_date` datetime DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `payments`
--

INSERT INTO `payments` (`payment_id`, `booking_id`, `amount`, `payment_status`, `transaction_ref`, `payment_date`) VALUES
(1, 1, 1000.00, 'pending', NULL, NULL),
(2, 2, 1000.00, 'pending', NULL, NULL),
(3, 3, 1000.00, 'pending', NULL, NULL),
(4, 4, 1000.00, 'pending', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `user_id` int(11) NOT NULL,
  `name` varchar(100) NOT NULL,
  `email` varchar(100) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `role` enum('patient','dietitian','admin') NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`user_id`, `name`, `email`, `password_hash`, `role`) VALUES
(1, 'Pooja Admin', 'admin@carebridge.com', '$2b$10$QJbVspVVSSQY0eBscFXTRe77aghJv7SQcDILbQu.g9QTK5sAzy2qS', 'admin'),
(2, 'Priya Shrestha', 'priya@carebridge.com', '$2b$10$9taYzY6E6KFJvvxHsXrXwuLfxqoHAJmUFhwIwqHU9hfm7vp57ho.S', 'dietitian'),
(3, 'Test Patient', 'testpatient01@gmail.com', '$2b$10$iIH4wECROm3xk9EHiiyu6.LRyJWRnXKCA.l0VVeMFiYsDEvhYbWo.', 'patient'),
(5, 'Rama raj', 'rama@gmail.com', '$2b$10$38bO4J.qmCd3ve9LKEkjnufs5AxNKwgwtSzga2CjSegAb4pnKawb6', 'patient'),
(6, 'Meena Bhandari', 'meena@gmail.com', '$2b$10$Bb96cjJ9c62HraSCHfW60eBkONpO4B/JT8Hcfl3F2shhrIWRA70Lm', 'patient'),
(7, 'Riya Adhikari', 'riya@carebridge.com', '$2b$10$9taYzY6E6KFJvvxHsXrXwuLfxqoHAJmUFhwIwqHU9hfm7vp57ho.S', 'dietitian');

-- --------------------------------------------------------

--
-- Table structure for table `walk_in_patients`
--

CREATE TABLE `walk_in_patients` (
  `walk_in_id` int(11) NOT NULL,
  `patient_id` int(11) DEFAULT NULL,
  `dietitian_id` int(11) NOT NULL,
  `admin_id` int(11) NOT NULL,
  `entry_date` datetime NOT NULL,
  `package_type` varchar(50) DEFAULT NULL,
  `mode` varchar(30) DEFAULT NULL,
  `payment_received` tinyint(1) DEFAULT 0
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `walk_in_patients`
--

INSERT INTO `walk_in_patients` (`walk_in_id`, `patient_id`, `dietitian_id`, `admin_id`, `entry_date`, `package_type`, `mode`, `payment_received`) VALUES
(1, 1, 1, 1, '2026-12-08 20:29:25', 'counselling', 'online', 0);

--
-- Indexes for dumped tables
--

--
-- Indexes for table `admins`
--
ALTER TABLE `admins`
  ADD PRIMARY KEY (`admin_id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `bookings`
--
ALTER TABLE `bookings`
  ADD PRIMARY KEY (`booking_id`),
  ADD KEY `patient_id` (`patient_id`),
  ADD KEY `dietitian_id` (`dietitian_id`),
  ADD KEY `package_id` (`package_id`);

--
-- Indexes for table `dietitians`
--
ALTER TABLE `dietitians`
  ADD PRIMARY KEY (`dietitian_id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `packages`
--
ALTER TABLE `packages`
  ADD PRIMARY KEY (`package_id`),
  ADD KEY `dietitian_id` (`dietitian_id`);

--
-- Indexes for table `patients`
--
ALTER TABLE `patients`
  ADD PRIMARY KEY (`patient_id`),
  ADD KEY `user_id` (`user_id`);

--
-- Indexes for table `payments`
--
ALTER TABLE `payments`
  ADD PRIMARY KEY (`payment_id`),
  ADD KEY `booking_id` (`booking_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`user_id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `walk_in_patients`
--
ALTER TABLE `walk_in_patients`
  ADD PRIMARY KEY (`walk_in_id`),
  ADD KEY `patient_id` (`patient_id`),
  ADD KEY `dietitian_id` (`dietitian_id`),
  ADD KEY `admin_id` (`admin_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `admins`
--
ALTER TABLE `admins`
  MODIFY `admin_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `bookings`
--
ALTER TABLE `bookings`
  MODIFY `booking_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `dietitians`
--
ALTER TABLE `dietitians`
  MODIFY `dietitian_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `packages`
--
ALTER TABLE `packages`
  MODIFY `package_id` int(11) NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `patients`
--
ALTER TABLE `patients`
  MODIFY `patient_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=4;

--
-- AUTO_INCREMENT for table `payments`
--
ALTER TABLE `payments`
  MODIFY `payment_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=5;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `user_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `walk_in_patients`
--
ALTER TABLE `walk_in_patients`
  MODIFY `walk_in_id` int(11) NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `admins`
--
ALTER TABLE `admins`
  ADD CONSTRAINT `admins_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`);

--
-- Constraints for table `bookings`
--
ALTER TABLE `bookings`
  ADD CONSTRAINT `bookings_ibfk_1` FOREIGN KEY (`patient_id`) REFERENCES `patients` (`patient_id`),
  ADD CONSTRAINT `bookings_ibfk_2` FOREIGN KEY (`dietitian_id`) REFERENCES `dietitians` (`dietitian_id`),
  ADD CONSTRAINT `bookings_ibfk_3` FOREIGN KEY (`package_id`) REFERENCES `packages` (`package_id`);

--
-- Constraints for table `dietitians`
--
ALTER TABLE `dietitians`
  ADD CONSTRAINT `dietitians_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`);

--
-- Constraints for table `packages`
--
ALTER TABLE `packages`
  ADD CONSTRAINT `packages_ibfk_1` FOREIGN KEY (`dietitian_id`) REFERENCES `dietitians` (`dietitian_id`);

--
-- Constraints for table `patients`
--
ALTER TABLE `patients`
  ADD CONSTRAINT `patients_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`user_id`);

--
-- Constraints for table `payments`
--
ALTER TABLE `payments`
  ADD CONSTRAINT `payments_ibfk_1` FOREIGN KEY (`booking_id`) REFERENCES `bookings` (`booking_id`);

--
-- Constraints for table `walk_in_patients`
--
ALTER TABLE `walk_in_patients`
  ADD CONSTRAINT `walk_in_patients_ibfk_1` FOREIGN KEY (`patient_id`) REFERENCES `patients` (`patient_id`),
  ADD CONSTRAINT `walk_in_patients_ibfk_2` FOREIGN KEY (`dietitian_id`) REFERENCES `dietitians` (`dietitian_id`),
  ADD CONSTRAINT `walk_in_patients_ibfk_3` FOREIGN KEY (`admin_id`) REFERENCES `admins` (`admin_id`);
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
