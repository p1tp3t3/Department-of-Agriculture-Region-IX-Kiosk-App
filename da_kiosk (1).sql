-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Jun 12, 2026 at 02:18 PM
-- Server version: 10.4.28-MariaDB
-- PHP Version: 8.2.4

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `da_kiosk`
--

-- --------------------------------------------------------

--
-- Table structure for table `announcement`
--

CREATE TABLE `announcement` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `title` varchar(255) NOT NULL,
  `description` text NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `announcement`
--

INSERT INTO `announcement` (`id`, `title`, `description`, `created_at`, `updated_at`) VALUES
(1, 'Quasi alias aliquam qui ipsa enim.', 'Doloremque enim et laborum sapiente explicabo provident aut. Atque facilis non ipsum dolorem. Magnam aut delectus quaerat ad aut officiis. Atque alias sed laboriosam quia adipisci. Incidunt voluptas nihil sunt ducimus architecto inventore. Dolorem quod eos deserunt aut.', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(2, 'Harum non iusto et perspiciatis ut est.', 'Ea voluptatibus ut fuga impedit nisi maiores consequuntur error. Nisi omnis voluptatem recusandae rerum ut excepturi non. Molestiae itaque cumque nulla ex natus.', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(3, 'Dolor impedit harum corrupti officia magni rerum quo aperiam.', 'Ipsam quibusdam voluptatem et assumenda libero. Nostrum ea odit qui culpa. Et voluptate fugiat dolores reprehenderit eos minima dolorum.', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(4, 'Ut blanditiis porro velit repellat sit.', 'Consequatur quis maxime ea omnis quidem quia. Et aut inventore autem at sunt consectetur. Et a quis harum temporibus. Quia maiores eos aliquam amet. Saepe optio aliquid quaerat quis nobis sint suscipit. Ratione veritatis neque commodi facilis enim vel.', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(5, 'In dignissimos et molestiae recusandae.', 'Non dolores voluptatem consequatur fugit et nihil sequi. Quod aspernatur ipsum voluptas sequi. Sed nemo aut sit. Et nihil et amet omnis voluptates aut pariatur.', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(6, 'Quas iste dolores asperiores doloremque nulla enim.', 'Dolor commodi expedita consequuntur iste laudantium sed odit. Perferendis unde ut veniam quis blanditiis voluptatum. Nobis et tenetur optio veniam.', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(7, 'Vero qui dolores nam perferendis.', 'Ut quis dolores impedit hic cum iste. Maiores unde ut et odio eligendi. Dolore vel dicta sunt minus laborum enim animi. Quos et qui dolorum excepturi.', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(8, 'Consectetur necessitatibus voluptate nihil.', 'Reprehenderit commodi fugit aut consequatur soluta. Voluptatibus nostrum sit ea alias consequuntur magni. Quisquam quia a eligendi. Et sit sit vero sit.', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(9, 'Consequatur non temporibus sit et.', 'Et possimus fugit ea ducimus consectetur quidem. Libero et nam quis vel aperiam laboriosam quaerat. Dolores assumenda qui est aspernatur non. Asperiores aut sint et est.', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(10, 'Blanditiis est omnis eligendi corrupti dicta.', 'Quo voluptatibus tempora sint qui ut. Ab delectus vel magnam dolore sit recusandae atque. Nisi id error deserunt optio fugiat recusandae dolore. Tempore illo incidunt facere ea consequatur sed.', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(11, 'Qui porro nam quia facilis voluptatem est.', 'Excepturi eos tempore assumenda voluptatem harum sequi. Exercitationem eos porro nihil molestias. Ex maxime sed sint at amet. Nihil et molestiae ut harum distinctio repellendus. Deserunt laudantium delectus rerum ipsum quis at.', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(12, 'Nobis inventore asperiores dolorum quisquam quia.', 'Est et ea perferendis voluptates error tenetur. Facilis est explicabo rerum molestiae error. Fugiat culpa nihil qui quis dolorem consequuntur et. Quam non omnis sunt qui rerum.', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(13, 'Occaecati harum sed eum quasi id sed qui.', 'Error quos commodi quis quo saepe sed impedit. Nihil rerum aspernatur animi nisi. Officia facere tenetur iure perferendis ut corporis. Autem temporibus necessitatibus vero quia qui iure ut ipsa. Et voluptatem eligendi nihil quas non quasi molestiae.', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(14, 'Debitis possimus nobis assumenda voluptatem.', 'Provident temporibus laboriosam fugit laboriosam nesciunt. Autem laboriosam adipisci quaerat sint. Esse sit dolor laborum eius id sit.', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(15, 'Nihil asperiores commodi totam quisquam enim error officiis.', 'Tenetur et omnis consequuntur. Cumque veniam dolor mollitia dignissimos. Nemo qui fugiat occaecati sapiente ea eos iusto. Repellat voluptates totam voluptatibus facilis voluptatem sunt. Fugiat consequatur ut dolores architecto sit dolores voluptatem. Veritatis sed expedita sed.', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(16, 'Eum occaecati quia consequuntur ut.', 'Non quae ea explicabo et et voluptas velit vel. Ad voluptas id alias qui incidunt sint assumenda nesciunt. Harum aperiam optio dolores vero quia quaerat expedita. Tenetur praesentium iste hic vel. Tempora aut iure ipsum laudantium voluptatem eos.', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(17, 'Laboriosam voluptatem veritatis distinctio tempore recusandae.', 'Qui dolore quos at est dolorem officiis. Debitis suscipit eum similique corporis illum et sit. Quaerat voluptas architecto et molestiae. Est soluta quia velit nam dolor corrupti voluptas. Porro modi ut voluptas aliquam eos sit. Asperiores velit quis voluptatum eos.', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(18, 'Amet placeat aut ipsa incidunt molestias et omnis.', 'Consequatur sed earum facere sapiente repellendus autem sequi. Aut molestiae maxime et est eius facilis. Delectus incidunt corrupti error. Molestias aliquam qui et repellendus. Non quo aliquid et placeat ut. Aliquid saepe consequatur dolor autem in dolore.', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(19, 'Error rem ut sit corrupti dolorum.', 'Quis mollitia incidunt et molestiae et ut. Aut illum delectus id expedita nisi et molestiae. Veritatis et veritatis sunt ipsam et exercitationem totam. Eos vel consectetur omnis tempora. Aliquam a aliquam et quasi. Et voluptas repellendus hic.', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(20, 'Iusto commodi quam exercitationem.', 'Et accusamus fuga commodi cupiditate. Repellat omnis dolores excepturi eum aut eos voluptatem. Reiciendis voluptatibus sint ipsa pariatur dicta praesentium molestias voluptatibus. Rerum facilis impedit rerum iste excepturi dolore voluptatem. Velit quod ut iure porro amet.', '2026-03-15 08:44:33', '2026-03-15 08:44:33');

-- --------------------------------------------------------

--
-- Table structure for table `building`
--

CREATE TABLE `building` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(23) NOT NULL,
  `picture` text NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `building`
--

INSERT INTO `building` (`id`, `name`, `picture`, `created_at`, `updated_at`) VALUES
(1, 'Building Phase 1', 'building_69b6d9ca68185.jfif', '2026-03-15 08:09:46', '2026-03-15 08:09:46'),
(2, 'Building Phase 2', 'building_69b6de0fcd220.jfif', '2026-03-15 08:10:07', '2026-03-15 08:27:59');

-- --------------------------------------------------------

--
-- Table structure for table `cache`
--

CREATE TABLE `cache` (
  `key` varchar(255) NOT NULL,
  `value` mediumtext NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `cache_locks`
--

CREATE TABLE `cache_locks` (
  `key` varchar(255) NOT NULL,
  `owner` varchar(255) NOT NULL,
  `expiration` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `contacts`
--

CREATE TABLE `contacts` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `label` varchar(255) NOT NULL,
  `icon` varchar(255) NOT NULL,
  `info` varchar(255) NOT NULL,
  `link` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `employee`
--

CREATE TABLE `employee` (
  `id_number` varchar(255) NOT NULL,
  `first_name` varchar(21) NOT NULL,
  `middle_name` varchar(21) DEFAULT NULL,
  `last_name` varchar(21) NOT NULL,
  `profile_picture` text NOT NULL,
  `position_id` bigint(20) UNSIGNED NOT NULL,
  `facility_id` bigint(20) UNSIGNED NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `employee`
--

INSERT INTO `employee` (`id_number`, `first_name`, `middle_name`, `last_name`, `profile_picture`, `position_id`, `facility_id`, `created_at`, `updated_at`) VALUES
('R-123', 'Madonna', NULL, 'Gerlach', 'profile_69b6e189d50ef.jpg', 21, 6, '2026-03-15 08:43:16', '2026-03-16 22:38:42'),
('R-1245', 'Alanna', 'Ryan', 'D\'Amore', 'profile_69b6e18b97e9d.jpg', 20, 12, '2026-03-15 08:43:16', '2026-03-16 22:32:54'),
('R-143', 'Olaf', 'Aufderhar', 'Runolfsdottir', 'profile_69b6e17b4adb3.jpg', 8, 13, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-153', 'Nolan', 'Beier', 'Green', 'profile_69b6e19b37ca4.jpg', 18, 5, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-159', 'Nathanael', 'Bartell', 'Dickens', 'profile_69b6e178c8be9.jpg', 10, 1, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-163', 'Morgan', 'Torphy', 'Barrows', 'profile_69b6e1827636b.jpg', 3, 10, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-170', 'Jamie', 'Grimes', 'Parker', 'profile_69b6e17c17fa0.jpg', 15, 3, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-185', 'Kiera', 'Marks', 'Becker', 'profile_69b6e17ee2368.jpg', 7, 12, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-214', 'Ayana', 'Brekke', 'Rath', 'profile_69b6e1a067baf.jpg', 8, 10, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-242', 'Josh', 'Parisian', 'Bergnaum', 'profile_69b6e196f27d9.jpg', 6, 18, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-363', 'Delbert', 'Dare', 'Wiza', 'profile_69b6e1a1108be.jpg', 1, 7, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-369', 'Willis', 'Steuber', 'Terry', 'profile_69b6e1a272fbf.jpg', 17, 3, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-384', 'Chase', 'Baumbach', 'Schroeder', 'profile_69b6e1a1aafa8.jpg', 12, 14, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-427', 'Edward', 'Bednar', 'Halvorson', 'profile_69b6e19a51e80.jpg', 17, 18, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-516', 'Willie', 'Schaefer', 'Balistreri', 'profile_69b6e17cc0ac2.jpg', 10, 2, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-520', 'Lane', 'Flatley', 'Kunde', 'profile_69b6e18ed0688.jpg', 7, 15, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-539', 'Lonzo', 'Kozey', 'Welch', 'profile_69b6e184c91af.jpg', 4, 7, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-545', 'Rafael', 'Buckridge', 'Reichel', 'profile_69b6e19f8ac48.jpg', 19, 8, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-615', 'Savanah', 'Keebler', 'Reynolds', 'profile_69b6e185a0bb7.jpg', 20, 19, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-641', 'Marina', 'Stoltenberg', 'Donnelly', 'profile_69b6e19ee42f2.jpg', 2, 10, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-666', 'Joan', 'Hyatt', 'Smitham', 'profile_69b6e18aac774.jpg', 15, 3, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-674', 'Luis', 'Kshlerin', 'Ziemann', 'profile_69b6e18850db5.jpg', 12, 9, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-688', 'Shanelle', 'Hagenes', 'King', 'profile_69b6e19971f96.jpg', 12, 8, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-696', 'Marie', 'Kihn', 'Cole', 'profile_69b6e1a331046.jpg', 21, 7, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-703', 'Olin', 'Borer', 'Anderson', 'profile_69b6e1a421774.jpg', 3, 14, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-710', 'Xander', 'McClure', 'Bailey', 'profile_69b6e198bbd02.jpg', 8, 13, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-757', 'Britney', 'Treutel', 'Hyatt', 'profile_69b6e17986b63.jpg', 21, 4, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-769', 'Joy', 'Wolff', 'Oberbrunner', 'profile_69b6e17626f17.jpg', 13, 7, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-779', 'Roselyn', 'Reynolds', 'Erdman', 'profile_69b6e197def8f.jpg', 4, 3, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-792', 'Laurianne', 'Dietrich', 'Kerluke', 'profile_69b6e17a69943.jpg', 19, 17, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-810', 'Vance', 'Mayert', 'Wisoky', 'profile_69b6e18671407.jpg', 17, 14, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-817', 'Morris', 'Windler', 'Will', 'profile_69b6e19d26a49.jpg', 15, 12, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-821', 'Vanessa', 'Nienow', 'Zboncak', 'profile_69b6e1772b165.jpg', 8, 18, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-840', 'Jacinto', 'Ernser', 'Kling', 'profile_69b6e1812c0e0.jpg', 17, 3, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-845', 'Fern', 'Satterfield', 'Grant', 'profile_69b6e18e16c32.jpg', 14, 16, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-852', 'Ezekiel', 'Roob', 'Shanahan', 'profile_69b6e177e85a9.jpg', 12, 14, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-897', 'Rosemarie', 'Hettinger', 'Grady', 'profile_69b6e19e0d5af.jpg', 9, 7, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-944', 'John', 'Hane', 'Armstrong', 'profile_69b6e1803233b.jpg', 11, 11, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-957', 'Leopoldo', 'Runte', 'Hammes', 'profile_69b6e19be8196.jpg', 17, 9, '2026-03-15 08:43:16', '2026-03-15 08:43:16'),
('R-984', 'Donato', 'Herzog', 'Anderson', 'profile_69b6e18c69fa5.jpg', 7, 3, '2026-03-15 08:43:16', '2026-03-15 08:43:16');

-- --------------------------------------------------------

--
-- Table structure for table `event`
--

CREATE TABLE `event` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `title` varchar(255) NOT NULL,
  `date_time_start` datetime NOT NULL,
  `date_time_end` datetime NOT NULL,
  `content` text NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `event`
--

INSERT INTO `event` (`id`, `title`, `date_time_start`, `date_time_end`, `content`, `created_at`, `updated_at`) VALUES
(1, 'Event 1', '2026-03-16 17:58:00', '2026-03-16 23:30:00', 'this is a new event', '2026-03-15 19:30:42', '2026-03-15 19:30:42'),
(2, 'Event 2', '2026-03-17 12:59:00', '2026-03-16 23:31:00', 'another event', '2026-03-15 19:31:47', '2026-03-15 19:31:47'),
(3, 'Event 3', '2026-03-18 12:59:00', '2026-03-16 23:32:00', 'another one', '2026-03-15 19:33:05', '2026-03-15 19:33:05'),
(4, 'Event 4', '2026-03-18 12:59:00', '2026-03-16 23:33:00', 'another one', '2026-03-15 19:33:42', '2026-03-15 19:33:42'),
(5, 'Event 5', '2026-03-19 12:59:00', '2026-03-16 23:34:00', 'this is another one', '2026-03-15 19:34:48', '2026-03-15 19:34:48'),
(6, 'Event 6', '2026-03-19 12:59:00', '2026-03-16 23:35:00', 'another one', '2026-03-15 19:35:09', '2026-03-15 19:35:09'),
(7, 'Event 7', '2026-03-20 12:59:00', '2026-03-16 23:36:00', 'another one', '2026-03-15 19:36:24', '2026-03-15 19:36:24');

-- --------------------------------------------------------

--
-- Table structure for table `facility`
--

CREATE TABLE `facility` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `building_id` bigint(20) UNSIGNED NOT NULL,
  `floor_id` bigint(20) UNSIGNED NOT NULL,
  `picture` text NOT NULL,
  `org_chart_picture` text DEFAULT NULL,
  `description` text DEFAULT NULL,
  `location` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`location`)),
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `facility`
--

INSERT INTO `facility` (`id`, `name`, `building_id`, `floor_id`, `picture`, `org_chart_picture`, `description`, `location`, `created_at`, `updated_at`) VALUES
(1, 'Information Section', 1, 1, 'facility_69b6db33bc04d.jfif', NULL, 'this is the information section', NULL, '2026-03-15 08:14:48', '2026-03-15 08:15:47'),
(2, 'Records Unit', 1, 1, 'facility_69b6dbc4ad7cf.jfif', NULL, 'this is the records unit', NULL, '2026-03-15 08:18:12', '2026-03-15 08:18:12'),
(3, 'Agri-Business And Marketing Assistance Division', 1, 1, 'facility_69b6dc087360a.jfif', NULL, 'this is the agri business and marketing assistance division', '[]', '2026-03-15 08:19:20', '2026-03-18 18:48:42'),
(4, 'Accounting Section', 1, 2, 'facility_69b6dca4cba12.jfif', NULL, 'this is the accounting section', NULL, '2026-03-15 08:20:35', '2026-03-15 08:21:56'),
(5, 'Budget Section', 1, 2, 'facility_69b6dcd94bee8.jfif', NULL, 'this is the budget section', NULL, '2026-03-15 08:22:49', '2026-03-15 08:22:49'),
(6, 'DA9 MPC', 1, 2, 'facility_69b6dd27d7d11.jfif', NULL, 'this is the da9 mpc', NULL, '2026-03-15 08:23:31', '2026-03-15 08:24:07'),
(7, 'ORED', 1, 3, 'facility_69b6dd43113e8.jfif', NULL, 'this is the ored', NULL, '2026-03-15 08:24:35', '2026-03-15 08:24:35'),
(8, 'Human Resource Management', 1, 3, 'facility_69b6dd649375c.jfif', NULL, 'this is the human resource management', NULL, '2026-03-15 08:25:08', '2026-03-15 08:25:08'),
(9, 'Bids And Awards Committee', 2, 5, 'facility_69b6ddb2b8405.jfif', NULL, 'this is the bids and awards committee', NULL, '2026-03-15 08:26:26', '2026-03-15 08:26:26'),
(10, 'RSBSA', 2, 5, 'facility_69b6deba0143e.jfif', NULL, 'this is the rsbsa', NULL, '2026-03-15 08:30:50', '2026-03-15 08:30:50'),
(11, 'Integrated Laboratory Division', 2, 5, 'facility_69b6df03643a2.jfif', NULL, 'this is the integrated laboratory division', NULL, '2026-03-15 08:32:03', '2026-03-15 08:32:03'),
(12, 'Regulatory Division', 2, 5, 'facility_69b6df2b4eee6.jfif', NULL, 'this is the regulatory division', NULL, '2026-03-15 08:32:43', '2026-03-15 08:32:43'),
(13, 'Driver\'s Lounge', 2, 4, 'facility_69b6df73a59f5.jfif', NULL, 'this is the driver\'s lounge', NULL, '2026-03-15 08:33:55', '2026-03-15 08:33:55'),
(14, 'Property Unit', 2, 4, 'facility_69b6df9d531f8.jfif', NULL, 'this is the property unit', NULL, '2026-03-15 08:34:37', '2026-03-15 08:34:37'),
(15, 'RAED', 2, 6, 'facility_69b6dfcc2795a.jfif', NULL, 'this is the raed', NULL, '2026-03-15 08:35:24', '2026-03-15 08:35:24'),
(16, 'ICT Unit Computer Repair Room', 2, 6, 'facility_69b6e01f853c5.jfif', NULL, 'this is the ict unit computer repair room', NULL, '2026-03-15 08:36:47', '2026-03-15 08:36:47'),
(17, 'ICT Unit', 2, 6, 'facility_69b6e049e971d.jfif', NULL, 'this is the ict unit', NULL, '2026-03-15 08:37:29', '2026-03-15 08:37:29'),
(18, 'Research Division', 2, 6, 'facility_69b6e07db4fab.jfif', NULL, 'this is the research division', NULL, '2026-03-15 08:38:21', '2026-03-15 08:38:21'),
(19, 'Legal Office', 2, 6, 'facility_69b6e0a69a69b.jfif', NULL, 'this is the legal office', NULL, '2026-03-15 08:39:02', '2026-03-15 08:39:02');

-- --------------------------------------------------------

--
-- Table structure for table `failed_jobs`
--

CREATE TABLE `failed_jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `uuid` varchar(255) NOT NULL,
  `connection` text NOT NULL,
  `queue` text NOT NULL,
  `payload` longtext NOT NULL,
  `exception` longtext NOT NULL,
  `failed_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `faq`
--

CREATE TABLE `faq` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `category` enum('general','facilities','services','events') NOT NULL,
  `question` text NOT NULL,
  `answer` text NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `faq`
--

INSERT INTO `faq` (`id`, `category`, `question`, `answer`, `created_at`, `updated_at`) VALUES
(3, 'services', 'Eos sunt vitae aut eum eligendi nisi eligendi perspiciatis iusto.?', 'Ut et voluptatem odio quos consequatur quia error voluptatem ex quia delectus animi.', '2026-03-15 19:42:12', '2026-03-16 22:41:54'),
(4, 'services', 'Iure quia quidem possimus ea nobis quibusdam labore.?', 'Quod dolores vel eos est exercitationem voluptatem voluptates neque dolor necessitatibus aut consectetur.', '2026-03-15 19:42:12', '2026-03-15 19:42:12'),
(5, 'events', 'Temporibus aspernatur tempora dolores quaerat dolore ducimus.?', 'Natus ipsa itaque cupiditate sit velit unde nulla eaque voluptatem autem quis tempora quia perferendis deleniti laboriosam eos exercitationem vitae cumque laborum quis.', '2026-03-15 19:42:12', '2026-03-15 19:42:12'),
(6, 'services', 'Et neque non consequatur qui ducimus qui ab consequatur sint.?', 'Beatae commodi fuga in quis nihil aut minima eaque dolor facilis repudiandae eius veniam sit velit aliquam aut error adipisci ut consequatur.', '2026-03-15 19:42:12', '2026-03-15 19:42:12'),
(7, 'facilities', 'Corrupti neque molestias id qui neque.?', 'Sequi debitis repudiandae qui quibusdam minima ea aut omnis voluptatem consequatur molestiae recusandae nihil perferendis illo quis corporis quis quam est ea nostrum natus veritatis atque consequatur eveniet.', '2026-03-15 19:42:12', '2026-03-15 19:42:12'),
(8, 'facilities', 'Omnis quam hic saepe accusantium corrupti.?', 'In qui odit recusandae occaecati aut facilis quibusdam autem est dolorem aspernatur sunt deserunt maxime pariatur repudiandae cumque qui velit et consequatur numquam aut sed voluptatem.', '2026-03-15 19:42:12', '2026-03-15 19:42:12'),
(9, 'services', 'Magni sit possimus molestiae vel beatae doloribus aut incidunt modi iste unde.?', 'Amet ad ut non ullam harum eos praesentium non atque nihil minus quasi quo qui et sint sed et voluptas quibusdam sunt et ut.', '2026-03-15 19:42:12', '2026-03-15 19:42:12'),
(10, 'general', 'Magnam aliquam ullam ut quis explicabo iusto odit doloremque itaque mollitia.?', 'A vel ea dolore ad veritatis dolorum assumenda nesciunt nihil ut laudantium ut.', '2026-03-15 19:42:12', '2026-03-15 19:42:12'),
(11, 'facilities', 'Eum quas aut ex quia accusamus deleniti est consequuntur.?', 'Et maxime non omnis minima blanditiis sunt molestiae modi ipsum cum ut rerum aut placeat est odit corporis occaecati et labore.', '2026-03-15 19:42:12', '2026-03-15 19:42:12'),
(12, 'services', 'Dolor est quos est officiis quia quia et rerum et aut.?', 'Iste est et a cupiditate quod beatae ducimus qui omnis odit fuga aliquam explicabo non sint eum nam maiores dolores sint voluptatem praesentium nostrum.', '2026-03-15 19:42:12', '2026-03-15 19:42:12'),
(13, 'services', 'Autem est qui voluptas eum aut aut natus inventore sint placeat.?', 'Reiciendis eveniet officia corrupti harum cupiditate velit sunt sunt eius incidunt quia et laborum aut vel aliquid doloribus neque qui.', '2026-03-15 19:42:12', '2026-03-15 19:42:12'),
(14, 'facilities', 'Repellat sunt quisquam quia quibusdam accusamus vero illum magnam voluptas voluptas.?', 'Asperiores error aut maxime nostrum necessitatibus nemo nobis in autem velit architecto sint ut aperiam et sint unde et minima alias temporibus velit.', '2026-03-15 19:42:12', '2026-03-15 19:42:12'),
(15, 'facilities', 'Delectus molestiae quibusdam odit quaerat ex dolor officiis maiores.?', 'Est possimus corrupti qui nostrum sit excepturi in numquam nemo itaque maiores odio similique dolorem cum ea molestiae porro libero rerum et.', '2026-03-15 19:42:12', '2026-03-15 19:42:12'),
(16, 'events', 'Rerum officia quibusdam aspernatur odit ab sit vel reiciendis perspiciatis.?', 'Esse voluptatum mollitia aspernatur neque rerum dolorum deleniti qui nihil aut voluptatum non.', '2026-03-15 19:42:12', '2026-03-15 19:42:12'),
(17, 'events', 'Ut quam amet est doloribus vitae molestiae.?', 'Officiis eos vel tenetur nihil aut qui nobis voluptatem rerum sit amet distinctio.', '2026-03-15 19:42:12', '2026-03-15 19:42:12'),
(18, 'events', 'Nihil sapiente asperiores perferendis sint voluptatibus sed non voluptas qui.?', 'Officia ad reiciendis eveniet quisquam soluta repellendus aut qui laboriosam repudiandae autem qui dolorum reiciendis.', '2026-03-15 19:42:12', '2026-03-15 19:42:12'),
(19, 'events', 'Necessitatibus ab labore quia dolorum voluptas rem.?', 'Harum aut voluptatem molestiae omnis dolores maxime similique maiores dolores quia perferendis sunt nostrum laborum nisi blanditiis impedit nam aperiam quia.', '2026-03-15 19:42:12', '2026-03-15 19:42:12'),
(20, 'services', 'Quidem perspiciatis sint esse quam unde suscipit consequatur et.?', 'Quaerat autem sunt in odit molestiae ad et mollitia culpa quasi ea sunt aspernatur.', '2026-03-15 19:42:12', '2026-03-15 19:42:12'),
(21, 'facilities', 'Sint optio et voluptate omnis recusandae.?', 'Ad et nostrum earum cumque ea ipsam repudiandae voluptas vitae veritatis dolores vero qui repellendus aut autem expedita officia id nemo voluptatem cum.', '2026-03-15 19:42:12', '2026-03-15 19:42:12'),
(22, 'facilities', 'Alias reiciendis quam eum maiores modi tenetur sed.?', 'Optio totam pariatur aut et rerum enim quidem quaerat ut veniam eos assumenda.', '2026-03-15 19:42:12', '2026-03-15 19:42:12');

-- --------------------------------------------------------

--
-- Table structure for table `floor`
--

CREATE TABLE `floor` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `building_id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `floor`
--

INSERT INTO `floor` (`id`, `building_id`, `name`) VALUES
(1, 1, 'Ground Level'),
(2, 1, 'Second Level'),
(3, 1, 'Third Level'),
(4, 2, 'Ground Level'),
(5, 2, 'Second Level'),
(6, 2, 'Third Level');

-- --------------------------------------------------------

--
-- Table structure for table `jobs`
--

CREATE TABLE `jobs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `queue` varchar(255) NOT NULL,
  `payload` longtext NOT NULL,
  `attempts` tinyint(3) UNSIGNED NOT NULL,
  `reserved_at` int(10) UNSIGNED DEFAULT NULL,
  `available_at` int(10) UNSIGNED NOT NULL,
  `created_at` int(10) UNSIGNED NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `job_batches`
--

CREATE TABLE `job_batches` (
  `id` varchar(255) NOT NULL,
  `name` varchar(255) NOT NULL,
  `total_jobs` int(11) NOT NULL,
  `pending_jobs` int(11) NOT NULL,
  `failed_jobs` int(11) NOT NULL,
  `failed_job_ids` longtext NOT NULL,
  `options` mediumtext DEFAULT NULL,
  `cancelled_at` int(11) DEFAULT NULL,
  `created_at` int(11) NOT NULL,
  `finished_at` int(11) DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `message`
--

CREATE TABLE `message` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `email` varchar(255) NOT NULL,
  `message` text NOT NULL,
  `last_replied_since` datetime DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `message`
--

INSERT INTO `message` (`id`, `name`, `email`, `message`, `last_replied_since`, `created_at`, `updated_at`) VALUES
(23, 'Manilyn dela serna', 'manilynd@pczc.edu.ph', 'testing', '2026-03-17 09:54:21', '2026-03-17 01:53:46', '2026-03-17 01:54:21'),
(24, 'Peter Justin Delos Reyes', 'peterjustin05@gmail.com', 'this is a concern', NULL, '2026-04-22 19:21:54', '2026-04-22 19:21:54');

-- --------------------------------------------------------

--
-- Table structure for table `migrations`
--

CREATE TABLE `migrations` (
  `id` int(10) UNSIGNED NOT NULL,
  `migration` varchar(255) NOT NULL,
  `batch` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `migrations`
--

INSERT INTO `migrations` (`id`, `migration`, `batch`) VALUES
(1, '0001_01_01_000000_create_users_table', 1),
(2, '0001_01_01_000001_create_cache_table', 1),
(3, '0001_01_01_000002_create_jobs_table', 1),
(4, '2025_04_10_110224_create_personal_access_tokens_table', 1),
(5, '2026_01_09_055634_create_faq_table', 1),
(6, '2026_01_11_151548_create_building_table', 1),
(7, '2026_01_11_151716_create_floor_table', 1),
(8, '2026_01_11_152503_create_facility_table', 1),
(9, '2026_01_11_152506_create_services_table', 1),
(10, '2026_01_11_153229_create_position_table', 1),
(11, '2026_01_11_165200_create_employee_table', 1),
(12, '2026_01_13_025109_create_url_table', 1),
(13, '2026_01_13_065559_create_event_table', 1),
(14, '2026_01_13_065607_create_news_table', 1),
(15, '2026_01_13_065620_create_announcement_table', 1),
(16, '2026_01_13_070426_create_settings_table', 1),
(17, '2026_01_13_071236_create_contacts_table', 1),
(18, '2026_01_29_012519_create_organizational_chart_table', 1),
(19, '2026_01_29_013527_create_organization_info', 1),
(20, '2026_03_15_010348_create_message_table', 1);

-- --------------------------------------------------------

--
-- Table structure for table `news`
--

CREATE TABLE `news` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `title` varchar(255) NOT NULL,
  `picture` text DEFAULT NULL,
  `short_description` text NOT NULL,
  `url` text NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `news`
--

INSERT INTO `news` (`id`, `title`, `picture`, `short_description`, `url`, `created_at`, `updated_at`) VALUES
(1, 'Beatae modi est iure ut.', 'facility_69b6e1e008539.jpg', 'Dicta praesentium repellendus quas fuga sed. Omnis eum eveniet assumenda aut. Vitae quia unde laudantium laboriosam. Vitae autem ut praesentium facilis atque magnam.', 'http://stroman.com/in-harum-necessitatibus-modi-enim', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(2, 'Doloribus nostrum autem quis aspernatur aut.', 'facility_69b6e1e1099f4.jpg', 'Amet sint enim aut adipisci amet et ipsam. Molestias voluptas aut aliquam impedit cumque. Provident ipsum a fugiat consequatur voluptas autem reiciendis. Sequi nisi ea ipsa optio. Nemo et natus et at vero sint. Rem ut voluptatum qui et consequatur et consequatur.', 'http://www.schuster.com/veritatis-illum-odio-dolor-ea-quidem-assumenda', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(3, 'Exercitationem est vel sed sint.', 'facility_69b6e1e225e89.jpg', 'Explicabo ut id amet qui quo. Tempora magnam distinctio aut ipsum. Ut doloremque voluptates impedit aut ipsum. A dolorem quo expedita quibusdam nihil.', 'http://keebler.com/voluptatem-pariatur-reprehenderit-aut-officia-asperiores-et.html', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(4, 'Facere voluptatem et minus dolore cumque qui.', 'facility_69b6e1e340ed4.jpg', 'Aut omnis ut totam dolor aspernatur. Et ducimus ut expedita non placeat est dolores. Possimus consequuntur quod error iste optio. Nulla minima consequatur et corporis. Eum ipsam maiores ut repellendus quibusdam facere inventore at.', 'http://pacocha.info/mollitia-voluptas-est-voluptas', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(5, 'Asperiores sint et optio nihil fugit qui.', 'facility_69b6e1e4973bf.jpg', 'Saepe dolorem nam alias quasi. Nobis voluptates culpa atque eos. Voluptatibus et quidem nostrum. Blanditiis officia itaque et laboriosam non sequi debitis maxime. Sit inventore sit et doloribus sunt. Officia alias tenetur recusandae at. Sit iusto incidunt maiores aut quasi.', 'http://russel.com/cum-quia-error-qui-eveniet-et.html', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(6, 'Autem voluptas ut iure quae et.', 'facility_69b6e1e5d54e2.jpg', 'Pariatur nobis hic occaecati saepe laboriosam et qui dolorum. Facilis natus minus enim nisi distinctio. Blanditiis nihil illum itaque quia. Quo repellendus molestiae vel. Sequi molestiae rerum sint voluptatum dolore at. Excepturi ut magnam necessitatibus iste qui commodi.', 'https://bogan.com/est-voluptates-placeat-est-voluptates-molestias-praesentium.html', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(7, 'Modi eos repellendus recusandae rem qui aut.', 'facility_69b6e1e69e803.jpg', 'Saepe sit reiciendis sit aut. Aut et tenetur dolor nesciunt eos libero. Voluptatum qui molestiae cupiditate harum. Expedita blanditiis molestiae incidunt iste distinctio. Temporibus qui asperiores occaecati. Ullam ut eos sed quia maxime ipsum aut.', 'http://www.langworth.com/doloremque-consequatur-nesciunt-cupiditate-natus-accusantium.html', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(8, 'Quisquam voluptate quidem est ipsam.', 'facility_69b6e1e788af9.jpg', 'Dignissimos nesciunt dolore labore vero asperiores sequi. Quasi deserunt fugiat exercitationem quae. Odio et natus accusantium quisquam fugit quidem asperiores fugit. Et soluta dignissimos atque et unde laudantium. Est labore distinctio laudantium maiores adipisci facilis. Consequatur illum sit qui qui sunt.', 'https://weber.net/quo-quia-soluta-voluptates-et-officia-laudantium-nihil-delectus.html', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(9, 'Qui eveniet aut tempore in repellendus aut.', 'facility_69b6e1e8a7d6b.jpg', 'Qui sed illum quod. Nihil vitae quia officia expedita nam. Vel est eveniet et quo voluptates corporis tempore cumque. Accusamus rerum laboriosam esse minima. Illo similique iusto nihil. Esse nihil inventore fuga hic sed.', 'https://www.dooley.com/quia-atque-quisquam-alias-quidem', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(10, 'Voluptas labore saepe illo eius sapiente praesentium.', 'facility_69b6e1e982afa.jpg', 'Facilis eius doloribus dolorum quis est. Non repudiandae et est eligendi rerum. Sequi nihil consequuntur sit quam non error. Deleniti sint rem iste ut perspiciatis. Voluptatum id vero est non est et. Autem mollitia at autem incidunt.', 'https://breitenberg.com/id-et-deserunt-maxime-et-sit-incidunt-natus-pariatur.html', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(11, 'Ea assumenda omnis libero voluptatem sapiente.', 'facility_69b6e1ea2286b.jpg', 'Et rerum qui dolor corrupti nulla nihil maiores. Corrupti dolor qui qui et et dolor nostrum. Nobis adipisci dolor vitae sapiente laborum odio mollitia libero. Quos aut rerum qui.', 'http://www.strosin.com/quo-sequi-possimus-quisquam-voluptates-unde-est-ullam', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(12, 'Unde a cumque qui dolorum non aut.', 'facility_69b6e1eae9d5a.jpg', 'Fugiat quo voluptas quisquam porro totam dolorem. Maiores voluptas consequuntur eum. Enim libero aut voluptatibus. Consequatur enim sit quasi et a culpa et. Ut nihil adipisci nemo provident laudantium quam accusantium. Aut enim qui vel dolores ut sapiente. Aut velit vel recusandae facere voluptas dolorem ut.', 'https://www.kunde.com/omnis-suscipit-ullam-est-molestias-id-esse-quia', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(13, 'Enim aperiam et ut architecto iusto molestias.', 'facility_69b6e1eb9eb93.jpg', 'Dolor illum culpa quia. Quam eius provident iusto accusamus sint. A quia veniam ut ut debitis. Aut quia aperiam qui sint voluptate officiis.', 'https://www.sauer.biz/eum-porro-reiciendis-et-asperiores-minus', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(14, 'Quasi neque voluptate nobis officiis qui consequatur.', 'facility_69b6e1ec6a327.jpg', 'Fugit voluptas natus nostrum sed. Omnis qui non natus delectus et et. Est eligendi iure enim voluptatibus vel. Fugiat et saepe alias velit.', 'http://mann.com/vel-odit-possimus-quia-aliquam-consectetur-et', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(15, 'Et sit tenetur doloremque impedit.', 'facility_69b6e1ed02c32.jpg', 'Iusto architecto sit quis eveniet eum expedita. Non fugiat ut voluptas aspernatur eum explicabo. Quod ut quia et et nostrum sit. Et dolor commodi exercitationem possimus sit et.', 'http://balistreri.com/', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(16, 'Quas omnis consequatur nesciunt praesentium perspiciatis.', 'facility_69b6e1ed9f981.jpg', 'Atque animi eos exercitationem sunt praesentium aut. Ipsum vitae dicta voluptas cum molestiae similique porro. Ut magnam rerum distinctio asperiores. Sed necessitatibus earum consequatur sed tempora repellat. Qui praesentium ullam ut tempore quo. Rerum sint rerum rerum.', 'http://www.monahan.com/quod-et-enim-eos-commodi-blanditiis-sit.html', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(17, 'At magni veritatis et sed vero tenetur.', 'facility_69b6e1ee5ce80.jpg', 'Natus ut deserunt non ducimus iusto asperiores dolore. Quam officia quis libero. Eius nemo repudiandae sed magni quia. Natus quae facere quisquam quo.', 'https://www.jast.com/id-est-consequatur-in', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(18, 'Fugiat repellendus dicta minus odio beatae.', 'facility_69b6e1ef4a54d.jpg', 'Vero praesentium consequuntur delectus. Repellat cumque officiis est. Nesciunt ad voluptatem voluptatum et laborum. Velit maiores quas voluptate excepturi. Quae ut eum nulla. Deserunt iure dignissimos assumenda exercitationem fugit sit quia. Numquam ut nihil perspiciatis ut nulla repudiandae alias.', 'http://www.nicolas.org/tempore-quisquam-cumque-inventore-omnis-blanditiis.html', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(19, 'Et eius minima ut.', 'facility_69b6e1efd4849.jpg', 'Dolores recusandae labore fugiat est omnis maiores laborum. Voluptas iste excepturi porro voluptas eligendi perferendis nobis. Qui quo atque ut pariatur aspernatur dolor. Et sit ullam tenetur tenetur voluptas. Reprehenderit quibusdam illum eaque sequi. Reprehenderit eos aut aperiam nisi eveniet deserunt.', 'http://corkery.com/', '2026-03-15 08:44:33', '2026-03-15 08:44:33'),
(20, 'Fugit vel consequatur vel voluptatum voluptates inventore.', 'facility_69b6e1f081ec7.jpg', 'Officia quam placeat possimus ipsum rerum placeat reiciendis. Tempore alias vitae dolor dolorem qui quo. Labore sint repudiandae aut sunt labore. Enim magni voluptatem facere et praesentium nisi est. Neque aliquid sed doloremque sapiente neque dolor exercitationem quas. Porro vel nemo officia aut repellat est voluptate.', 'http://jast.com/occaecati-quidem-expedita-maiores-excepturi-sequi-at-harum-iure', '2026-03-15 08:44:33', '2026-03-15 08:44:33');

-- --------------------------------------------------------

--
-- Table structure for table `organizational_chart`
--

CREATE TABLE `organizational_chart` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `picture` text NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `organizational_chart`
--

INSERT INTO `organizational_chart` (`id`, `name`, `picture`, `created_at`, `updated_at`) VALUES
(1, 'Functional Organizational Structure', 'org-chart_69b6da678ae99.jfif', '2026-03-15 08:12:23', '2026-03-15 08:12:23');

-- --------------------------------------------------------

--
-- Table structure for table `organization_info`
--

CREATE TABLE `organization_info` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `about` text DEFAULT NULL,
  `vision` text DEFAULT NULL,
  `mission` text DEFAULT NULL,
  `mandate` text DEFAULT NULL,
  `client_satisfaction_link` text DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `organization_info`
--

INSERT INTO `organization_info` (`id`, `about`, `vision`, `mission`, `mandate`, `client_satisfaction_link`, `created_at`, `updated_at`) VALUES
(1, 'Foundations of Institutional Agriculture (1898–1930s)					\r\n		\r\nThe roots of modern Philippine agriculture were established during the transition from Spanish colonial rule—which focused on export crops like tobacco, sugar, and abaca—to the first Philippine Republic. Following the 1898 declaration of independence, the Department of Agriculture and Manufacturing was officially created on June 23, 1898. Under subsequent American sovereignty in 1901, the focus shifted toward diversification, specifically prioritizing staples like rice. This era was defined by rapid institutional restructuring, most notably the Reorganization Act of 1932, which split the Bureau of Agriculture into the Bureau of Plant Industry and the Bureau of Animal Industry to better manage specialized production.								\r\n		\r\n\r\nPost-War Growth and the Drive for Self-Sufficiency (1940s–1980s)					\r\n					\r\nFollowing the devastation of the Pacific War, the department was reconstituted in 1945, eventually becoming the Department of Agriculture and Natural Resources (DANR). The 1950s and 60s ushered in a period of rural development, marked by the establishment of the Bureau of Agricultural Extension in 1953 and the Philippines joining the UN Food and Agriculture Organization. A major turning point occurred in 1968 when the country became a rice exporter for the first time. This momentum continued into the 1970s with the Masagana 99 program, which revolutionized rice production. During this period, the agency expanded its reach significantly, establishing 12 regional offices to decentralize agricultural supervision.								\r\n\r\n\r\nModern Reform and Sustainable Frameworks (1986–2010s)					\r\n				\r\nThe post-EDSA era brought a shift toward “agriculture as business,” triggered by EO 116 in 1987, which mandated the DA to provide policy frameworks for export-oriented enterprises. Significant legislative milestones like the Agriculture and Fisheries Modernization Act (AFMA) of 1998 sought to industrialize the sector. In the early 2000s, the department set ambitious targets, including Goal 1, which aimed to develop 2 million hectares of new agribusiness land and create 2 million jobs. By 2010, the focus evolved toward sustainability with the Organic Agriculture Act and the Agri-Pinoy strategic framework, which continues to guide the department’s mission of achieving food self-sufficiency through optimized resource management.', 'A modernized smallholder Agriculture and Fisheries, a diversified rural economy that is dynamic, technologically advance and internationally competitive. its transformation is guided by the sound practices of resource sustainability, the principles of social justice, and a strong private sector participation.', 'To help and empower the farming and fishing communities and private sector to produce enough, accessible and affordable food for every filipino and decent income for all.', 'The Department is the principal agency of the Philippines Government responsible for the promotion of agriculture development by providing the policy framework, public investment, and support services needed for domestic and export-oriented business enterprises.', 'https://docs.google.com/forms/d/e/1FAIpQLSfIZW35nkFyDb4Upd0I76nL0WYaiMlrTsc0ziRQthdSMpHTyg/viewform?usp=publish-editor', NULL, NULL);

-- --------------------------------------------------------

--
-- Table structure for table `personal_access_tokens`
--

CREATE TABLE `personal_access_tokens` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `tokenable_type` varchar(255) NOT NULL,
  `tokenable_id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `token` varchar(64) NOT NULL,
  `abilities` text DEFAULT NULL,
  `last_used_at` timestamp NULL DEFAULT NULL,
  `expires_at` timestamp NULL DEFAULT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `position`
--

CREATE TABLE `position` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `position`
--

INSERT INTO `position` (`id`, `name`, `created_at`, `updated_at`) VALUES
(1, 'Office Clerk', '2026-03-15 08:42:23', '2026-03-16 22:55:55'),
(2, 'Administrative Officer', '2026-03-15 08:42:23', '2026-03-15 08:42:23'),
(3, 'Senior Administrative Officer', '2026-03-15 08:42:23', '2026-03-15 08:42:23'),
(4, 'Records Officer', '2026-03-15 08:42:23', '2026-03-15 08:42:23'),
(5, 'Information Officer', '2026-03-15 08:42:23', '2026-03-15 08:42:23'),
(6, 'Technical Assistant', '2026-03-15 08:42:23', '2026-03-15 08:42:23'),
(7, 'IT Officer', '2026-03-15 08:42:23', '2026-03-15 08:42:23'),
(8, 'Systems Administrator', '2026-03-15 08:42:23', '2026-03-15 08:42:23'),
(9, 'Planning Officer', '2026-03-15 08:42:23', '2026-03-15 08:42:23'),
(10, 'Budget Officer', '2026-03-15 08:42:23', '2026-03-15 08:42:23'),
(11, 'Finance Officer', '2026-03-15 08:42:23', '2026-03-15 08:42:23'),
(12, 'Accounting Officer', '2026-03-15 08:42:23', '2026-03-15 08:42:23'),
(13, 'Human Resource Officer', '2026-03-15 08:42:23', '2026-03-15 08:42:23'),
(14, 'Procurement Officer', '2026-03-15 08:42:23', '2026-03-15 08:42:23'),
(15, 'Legal Officer', '2026-03-15 08:42:23', '2026-03-15 08:42:23'),
(16, 'Project Coordinator', '2026-03-15 08:42:23', '2026-03-15 08:42:23'),
(17, 'Operations Manager', '2026-03-15 08:42:23', '2026-03-15 08:42:23'),
(18, 'Department Head', '2026-03-15 08:42:23', '2026-03-15 08:42:23'),
(19, 'Assistant Department Head', '2026-03-15 08:42:23', '2026-03-15 08:42:23'),
(20, 'Director', '2026-03-15 08:42:23', '2026-03-15 08:42:23'),
(21, 'Assistant Director', '2026-03-15 08:42:23', '2026-03-15 08:42:23');

-- --------------------------------------------------------

--
-- Table structure for table `services`
--

CREATE TABLE `services` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `facility_id` bigint(20) UNSIGNED NOT NULL,
  `description` text NOT NULL,
  `pdf_file` text NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `services`
--

INSERT INTO `services` (`id`, `name`, `facility_id`, `description`, `pdf_file`, `created_at`, `updated_at`) VALUES
(1, 'Occaecati accusamus aperiam atque aliquam temporibus.', 16, 'Voluptas eaque non dolorem. Molestiae eum impedit error. Quas quia et voluptatum aut eligendi repellat eius.', 'service_69b975528f381.pdf', '2026-03-15 19:38:26', '2026-03-17 07:37:54'),
(2, 'Quaerat nisi reprehenderit eaque rem.', 9, 'Quibusdam aliquam sequi atque occaecati cumque magni. Pariatur ut velit amet et amet et doloremque. Nobis ut enim est quis laboriosam est ipsa.', 'service_69b77b321b195.pdf', '2026-03-15 19:38:26', '2026-03-15 19:38:26'),
(3, 'Et ea dicta atque deserunt non.', 17, 'Dolor laudantium doloribus soluta est eum accusantium. Porro eos doloribus sunt odio non.', 'service_69b77b321c005.pdf', '2026-03-15 19:38:26', '2026-03-15 19:38:26'),
(4, 'Animi facere et aut rem quis.', 1, 'Nemo nobis expedita beatae exercitationem eum praesentium voluptas. Aut et quo eveniet eos ut et.', 'service_69b77b321cd2d.pdf', '2026-03-15 19:38:26', '2026-03-15 19:38:26'),
(5, 'Nihil odit sunt provident eum repellendus veniam.', 12, 'Voluptatem aliquid quisquam id dolor. Voluptates voluptatem asperiores impedit id nemo minima.', 'service_69b77b321da88.pdf', '2026-03-15 19:38:26', '2026-03-15 19:38:26'),
(6, 'Sed odio fugiat odio et provident sequi.', 2, 'Numquam autem libero illo voluptas. Culpa qui assumenda qui cum placeat et corporis. Unde libero ut quis quia aut.', 'service_69b77b3221b60.pdf', '2026-03-15 19:38:26', '2026-03-15 19:38:26'),
(7, 'Minima alias doloribus provident expedita aut beatae.', 15, 'Consequatur corporis sit atque dolores aut omnis rerum. Animi fugiat veniam sunt dolorem architecto. Velit porro molestias nesciunt sint.', 'service_69b77b32236af.pdf', '2026-03-15 19:38:26', '2026-03-15 19:38:26'),
(8, 'Eaque sit quos ex quam exercitationem laborum.', 2, 'Sit vel voluptatum aliquam sapiente sunt debitis pariatur. Commodi tempore inventore repudiandae eius est.', 'service_69b77b3225730.pdf', '2026-03-15 19:38:26', '2026-03-15 19:38:26'),
(9, 'Quo distinctio architecto perspiciatis impedit.', 18, 'Omnis hic atque vel ad. Praesentium quia veritatis voluptatum ex aliquam nobis maxime. Et in voluptate sint eligendi voluptas quis ut.', 'service_69b77b322884d.pdf', '2026-03-15 19:38:26', '2026-03-15 19:38:26'),
(10, 'Architecto in amet atque omnis et quia.', 2, 'Aut consequatur voluptatem assumenda aspernatur et porro. Totam et et voluptas qui voluptatem vel.', 'service_69b77b322a8db.pdf', '2026-03-15 19:38:26', '2026-03-15 19:38:26'),
(11, 'Sit qui eligendi et exercitationem esse doloremque.', 19, 'Sequi consequatur perspiciatis consequatur suscipit sed deserunt distinctio. Facere esse harum cum dolor. Ipsam a suscipit molestiae commodi ipsa sit delectus ipsam.', 'service_69b77b322d156.pdf', '2026-03-15 19:38:26', '2026-03-15 19:38:26'),
(12, 'Impedit et rerum hic reprehenderit recusandae.', 9, 'Et ut error fugiat dolores qui laudantium. Eum ad tempore pariatur voluptas cumque vel et. Ex minima atque nesciunt a impedit eveniet suscipit.', 'service_69b77b322f229.pdf', '2026-03-15 19:38:26', '2026-03-15 19:38:26'),
(13, 'Eos voluptas repudiandae eos quo quisquam.', 12, 'Similique dolore quis rerum dolor nam dolorem. Rem a qui voluptas et sit dignissimos.', 'service_69b77b3231605.pdf', '2026-03-15 19:38:26', '2026-03-15 19:38:26'),
(14, 'Possimus quasi assumenda quae et autem repudiandae.', 4, 'Exercitationem accusantium pariatur voluptatem non. Et architecto non officia in.', 'service_69b77b3233867.pdf', '2026-03-15 19:38:26', '2026-03-15 19:38:26'),
(15, 'Qui saepe neque aut modi ad voluptatem.', 10, 'Voluptas rerum a pariatur. Consequatur occaecati laudantium commodi adipisci accusamus laborum saepe.', 'service_69b77b323609d.pdf', '2026-03-15 19:38:26', '2026-03-15 19:38:26'),
(16, 'Voluptas ut magnam optio.', 17, 'Velit id sed dolorem sequi qui modi labore asperiores. Harum earum vel eaque illum deserunt fugiat. Odit repellendus nulla blanditiis temporibus sint et quisquam.', 'service_69b77b3238b77.pdf', '2026-03-15 19:38:26', '2026-03-15 19:38:26'),
(17, 'Explicabo architecto sunt quod qui eaque.', 16, 'Deserunt dolorum voluptas nisi. Autem quis ea sint quaerat commodi quos aliquam architecto.', 'service_69b77b3239783.pdf', '2026-03-15 19:38:26', '2026-03-15 19:38:26'),
(18, 'Debitis suscipit similique qui aut sed.', 2, 'Nesciunt cumque id in consequatur et aut. Minima ullam ipsa nihil. Ut quia ratione eligendi sint impedit.', 'service_69b77b323a583.pdf', '2026-03-15 19:38:26', '2026-03-15 19:38:26'),
(19, 'Vero reprehenderit mollitia pariatur a reprehenderit.', 5, 'Dignissimos fuga earum dignissimos dignissimos est quasi. Corrupti velit ut suscipit id autem dolores.', 'service_69b77b323d452.pdf', '2026-03-15 19:38:26', '2026-03-15 19:38:26'),
(20, 'Distinctio consectetur aut voluptatibus sit.', 11, 'Aut enim autem non eveniet. Doloribus aut repudiandae nulla sit provident eaque.', 'service_69b77b323f390.pdf', '2026-03-15 19:38:26', '2026-03-15 19:38:26'),
(21, 'Quia eligendi autem sequi.', 12, 'Explicabo soluta qui qui quos veniam dicta quaerat. Qui et rerum ea sed unde porro. Velit ratione dolore voluptas saepe veniam nihil.', 'service_69b77b32402d1.pdf', '2026-03-15 19:38:26', '2026-03-15 19:38:26'),
(22, 'Sunt ut nesciunt at.', 14, 'Dolor enim voluptatum commodi dolor. Ea fugiat quia eligendi veniam perspiciatis culpa modi. Qui optio autem qui inventore ut non perferendis doloribus.', 'service_69b77b3242766.pdf', '2026-03-15 19:38:26', '2026-03-15 19:38:26'),
(23, 'Accusantium sit exercitationem tempore occaecati sed mollitia voluptates.', 4, 'Laboriosam ut aut sequi suscipit accusantium qui velit. Magni quibusdam harum nisi tempora alias.', 'service_69b77b32446b8.pdf', '2026-03-15 19:38:26', '2026-03-15 19:38:26'),
(24, 'Molestiae eum doloribus quo consequatur.', 9, 'Accusantium consequatur velit neque corporis. Beatae porro et enim voluptates iure eum.', 'service_69b77b3245dfa.pdf', '2026-03-15 19:38:26', '2026-03-15 19:38:26'),
(25, 'Nesciunt quia ea et.', 6, 'Ipsam exercitationem rem esse dolore impedit sequi. Magnam dolore sapiente ut odio eligendi nobis voluptatibus aut. Et alias ut tempora consectetur tempora dolor placeat.', 'service_69b77b3247900.pdf', '2026-03-15 19:38:26', '2026-03-15 19:38:26');

-- --------------------------------------------------------

--
-- Table structure for table `sessions`
--

CREATE TABLE `sessions` (
  `id` varchar(255) NOT NULL,
  `user_id` bigint(20) UNSIGNED DEFAULT NULL,
  `ip_address` varchar(45) DEFAULT NULL,
  `user_agent` text DEFAULT NULL,
  `payload` longtext NOT NULL,
  `last_activity` int(11) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `sessions`
--

INSERT INTO `sessions` (`id`, `user_id`, `ip_address`, `user_agent`, `payload`, `last_activity`) VALUES
('1o7uxz2gRIPR71ZPhKGSCKotsNzUo4MtfWA1zXQD', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiTnRONGZJMlhqS2ZNem5BcnRMNlZFcHd0RWRSMjg5ak05Zm5CUGw2NiI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6NDA6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMC9vdmVydmlldy9kYXNoYm9hcmQiO31zOjY6Il9mbGFzaCI7YToyOntzOjM6Im9sZCI7YTowOnt9czozOiJuZXciO2E6MDp7fX19', 1776953078),
('aJqU4N79MWPlI92hxlaaPBN7SAD75ezb7nchkZov', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoiOUpiVER3Nkh0N2VQVUpCUHNyRE9uWWpZNGRZaE4zbzNVQ2g4NHJzciI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6NDA6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMC9vdmVydmlldy9kYXNoYm9hcmQiO31zOjY6Il9mbGFzaCI7YToyOntzOjM6Im9sZCI7YTowOnt9czozOiJuZXciO2E6MDp7fX19', 1776914883),
('hJ1LoDZWcMAJXdnVAtq06aWd2ILfSvJLkcCA2vzV', NULL, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36', 'YTozOntzOjY6Il90b2tlbiI7czo0MDoickZydlFkYmM4Mk5STUduTk5OdUhWem40Z2wyeFNBWlI2SEVLTzNXbyI7czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6MjE6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMCI7fXM6NjoiX2ZsYXNoIjthOjI6e3M6Mzoib2xkIjthOjA6e31zOjM6Im5ldyI7YTowOnt9fX0=', 1776913738),
('qv2WwUIf3nkXPQvr34RFDziTDCQrW6cKJAQlCcc8', 1, '127.0.0.1', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/147.0.0.0 Safari/537.36', 'YTo0OntzOjY6Il90b2tlbiI7czo0MDoiQzRhVEc4NVZYWGk3Ymc5NHZqaUhucmgyMXJUTUlRNnFKdlVXdGFGQSI7czo2OiJfZmxhc2giO2E6Mjp7czozOiJvbGQiO2E6MDp7fXM6MzoibmV3IjthOjA6e319czo5OiJfcHJldmlvdXMiO2E6MTp7czozOiJ1cmwiO3M6MzE6Imh0dHA6Ly8xMjcuMC4wLjE6ODAwMC9kYXNoYm9hcmQiO31zOjUwOiJsb2dpbl93ZWJfNTliYTM2YWRkYzJiMmY5NDAxNTgwZjAxNGM3ZjU4ZWE0ZTMwOTg5ZCI7aToxO30=', 1776915016);

-- --------------------------------------------------------

--
-- Table structure for table `settings`
--

CREATE TABLE `settings` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `about` text NOT NULL,
  `vision` text NOT NULL,
  `mission` text NOT NULL,
  `mandate` text NOT NULL,
  `created_at` timestamp NULL DEFAULT NULL,
  `updated_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- --------------------------------------------------------

--
-- Table structure for table `url`
--

CREATE TABLE `url` (
  `faq_id` bigint(20) UNSIGNED NOT NULL,
  `name` varchar(255) NOT NULL,
  `url` text NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `url`
--

INSERT INTO `url` (`faq_id`, `name`, `url`) VALUES
(4, 'Autem eveniet ullam facilis itaque quia nam.', 'http://buckridge.com/'),
(5, 'Ea enim provident voluptatum beatae.', 'http://www.cormier.com/voluptas-voluptatum-veritatis-repellat-eveniet-qui-vel'),
(5, 'Quam commodi hic et illo nobis sit.', 'http://jakubowski.com/'),
(5, 'Est repellendus ab quia ab optio.', 'http://hane.org/non-sit-enim-enim-labore'),
(5, 'Quas et aliquam modi labore.', 'http://www.wyman.com/molestiae-et-numquam-ratione-occaecati'),
(6, 'Exercitationem dignissimos maiores reprehenderit excepturi vel.', 'http://hand.org/qui-nobis-iusto-quos-ex-sed-quibusdam-accusantium'),
(6, 'Fugit quisquam omnis aliquid delectus cupiditate.', 'http://www.wisoky.info/deserunt-corporis-quis-a-at-aut.html'),
(6, 'Aspernatur sit a enim dolor.', 'https://braun.com/ratione-est-maxime-odio-accusantium-neque.html'),
(7, 'Itaque consequatur similique ducimus voluptas quos.', 'http://www.donnelly.biz/'),
(7, 'Vero aut reiciendis quas.', 'http://www.abshire.biz/'),
(7, 'Natus cum et velit.', 'https://www.vandervort.com/corporis-aut-fugiat-dolor-officiis-nihil-est-libero'),
(8, 'Laborum eos consequuntur hic nostrum.', 'http://www.yost.info/'),
(8, 'Voluptatem nisi dolor aut quibusdam aut magnam.', 'http://www.dietrich.info/inventore-quos-quia-libero-asperiores-voluptate-non.html'),
(8, 'Repellendus aut temporibus sunt ullam.', 'http://hickle.com/rerum-et-dolorem-excepturi-eius-quae-voluptatem-similique'),
(8, 'Suscipit sunt blanditiis necessitatibus unde.', 'https://cruickshank.com/quisquam-aut-vel-et-eveniet-quis-et.html'),
(8, 'Non reprehenderit eaque vel voluptate ab eaque.', 'http://parisian.org/totam-autem-illo-est-commodi.html'),
(9, 'Fugiat et incidunt molestias perspiciatis.', 'http://schuster.com/dolor-fugiat-assumenda-in-ut'),
(9, 'Dolores praesentium alias ex animi harum.', 'http://huels.com/dolor-rerum-ea-alias-doloribus-repellendus-aut-explicabo.html'),
(9, 'Omnis sequi fugiat quis nesciunt dolore.', 'http://www.bosco.com/et-est-neque-id-rerum'),
(10, 'Perferendis voluptas consectetur aut eligendi laboriosam possimus.', 'http://www.morissette.com/'),
(11, 'Consectetur fugit maiores quia.', 'http://walter.org/soluta-recusandae-ipsa-explicabo-architecto-placeat-sit-quam-aut.html'),
(11, 'Et necessitatibus ullam eos incidunt quisquam.', 'http://schaefer.com/neque-ratione-perferendis-nemo-magnam-nobis'),
(11, 'In aut culpa deserunt adipisci.', 'http://collins.com/'),
(11, 'Illum harum deserunt voluptatum voluptates fuga expedita.', 'https://runolfsson.net/quaerat-odit-dolore-tempore.html'),
(11, 'Dolorem nemo sit iste non iste aspernatur aut.', 'http://mclaughlin.com/sequi-ab-et-id-error.html'),
(12, 'Nisi accusantium corrupti nesciunt recusandae doloribus.', 'https://rodriguez.com/earum-et-ea-tenetur-vitae.html'),
(12, 'Consequatur accusamus eius esse.', 'https://www.turner.biz/rerum-ratione-explicabo-dignissimos-officiis-molestias'),
(13, 'Id ea aut ab laudantium.', 'https://hermiston.org/accusantium-velit-odit-qui-commodi-est-ut.html'),
(13, 'Quia odio maiores minus quasi voluptatem optio.', 'http://gerhold.info/illum-nulla-eum-deserunt-illum-nulla'),
(13, 'Ut voluptatem esse rerum saepe sequi consequatur.', 'http://www.hackett.com/qui-fuga-aut-corrupti-facilis-illum-expedita'),
(13, 'Molestiae placeat delectus odit mollitia provident quo.', 'http://www.kertzmann.biz/aliquid-laborum-nihil-minima-quisquam-incidunt-assumenda-odio-quis'),
(15, 'A nobis velit eveniet quod.', 'http://balistreri.com/voluptatem-non-non-ratione-quis'),
(16, 'Dolor sequi accusantium error est qui et.', 'https://spinka.info/blanditiis-accusantium-sit-voluptates-laboriosam-ut-maiores-voluptas.html'),
(16, 'Nihil rerum fuga rerum enim.', 'http://langworth.com/est-ut-veritatis-doloribus-quia-repellat-aliquam-et'),
(16, 'Aut ut adipisci non accusamus.', 'https://okon.biz/exercitationem-aperiam-est-error-omnis-eum-alias.html'),
(16, 'Dicta repudiandae voluptatem accusamus laborum.', 'https://cremin.com/ab-autem-quisquam-autem-et-mollitia.html'),
(17, 'Qui sit eum velit esse similique qui.', 'http://www.hamill.com/dignissimos-at-accusantium-alias-consequuntur-debitis-omnis-odit-maxime'),
(17, 'Similique suscipit doloremque quis quo id.', 'http://monahan.com/dolore-praesentium-fugiat-in-non-dignissimos'),
(18, 'Natus ut est et tenetur quia aut.', 'http://moen.info/perferendis-totam-autem-nesciunt-ea-aut'),
(18, 'Inventore quis ea inventore beatae.', 'https://www.klocko.com/omnis-sint-asperiores-molestiae-possimus-atque'),
(18, 'Illum beatae laudantium iusto culpa natus quae.', 'http://walsh.net/'),
(18, 'Quibusdam ducimus molestiae eligendi et corrupti.', 'http://schmidt.org/'),
(19, 'Consequuntur ratione amet itaque qui dolor.', 'http://shields.info/'),
(19, 'Cum dolores nihil labore eos nobis.', 'http://www.berge.org/unde-pariatur-quisquam-sed-rerum-et-soluta'),
(20, 'Repellat a non nesciunt maxime ut.', 'http://rice.com/'),
(20, 'Sit dolores magni doloribus qui molestiae totam.', 'http://www.barrows.com/'),
(20, 'Officia aut quos sint ut adipisci recusandae.', 'https://www.trantow.com/qui-aliquam-molestiae-ad-et-quod-itaque-praesentium'),
(20, 'Corporis eos quasi qui molestias ut.', 'https://parisian.com/et-illum-quia-et-saepe-eaque-delectus-inventore.html'),
(20, 'Provident veniam corrupti consequuntur repellat veniam.', 'http://www.hettinger.com/incidunt-repudiandae-sequi-vel-minima'),
(21, 'Ut consequatur amet consequuntur laudantium.', 'http://carroll.com/consectetur-voluptatum-assumenda-et-qui-omnis-libero-suscipit-dolores.html'),
(21, 'Facilis laboriosam accusamus et autem.', 'http://schaefer.com/vitae-odio-et-qui-animi-odit-aut-et-aut'),
(22, 'Voluptatem libero occaecati exercitationem.', 'http://lakin.com/et-vero-eaque-placeat-et'),
(22, 'Quia voluptatibus ut et.', 'http://mcglynn.com/voluptatum-quis-sit-ut-eveniet'),
(3, 'Ullam ea enim reiciendis autem vero.', 'http://okuneva.net/sequi-sequi-voluptate-voluptatibus-consequuntur-quod-numquam-odit'),
(3, 'Dolor vel iste vel sed soluta.', 'http://www.shanahan.org/corrupti-magnam-et-corporis-ea.html'),
(3, 'Error aperiam dolorum itaque.', 'http://koelpin.com/consectetur-velit-voluptatem-distinctio-consectetur.html');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `email` varchar(255) DEFAULT NULL,
  `username` varchar(255) NOT NULL,
  `password` text NOT NULL,
  `remember_token` varchar(100) DEFAULT NULL,
  `password_reset_token` varchar(15) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `email`, `username`, `password`, `remember_token`, `password_reset_token`, `created_at`) VALUES
(1, 'name123@email.com', 'xstrian123', '$2y$12$jnZblZ12qHs6kk1PFqz9teUy4ReGVaQhshKy76YwkdZyk.f1C40ie', NULL, NULL, '2026-03-15 00:44:44');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `announcement`
--
ALTER TABLE `announcement`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `building`
--
ALTER TABLE `building`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `cache`
--
ALTER TABLE `cache`
  ADD PRIMARY KEY (`key`);

--
-- Indexes for table `cache_locks`
--
ALTER TABLE `cache_locks`
  ADD PRIMARY KEY (`key`);

--
-- Indexes for table `contacts`
--
ALTER TABLE `contacts`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `employee`
--
ALTER TABLE `employee`
  ADD PRIMARY KEY (`id_number`),
  ADD KEY `employee_position_id_foreign` (`position_id`),
  ADD KEY `employee_facility_id_foreign` (`facility_id`);

--
-- Indexes for table `event`
--
ALTER TABLE `event`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `facility`
--
ALTER TABLE `facility`
  ADD PRIMARY KEY (`id`),
  ADD KEY `facility_building_id_foreign` (`building_id`),
  ADD KEY `facility_floor_id_foreign` (`floor_id`);

--
-- Indexes for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `failed_jobs_uuid_unique` (`uuid`);

--
-- Indexes for table `faq`
--
ALTER TABLE `faq`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `floor`
--
ALTER TABLE `floor`
  ADD PRIMARY KEY (`id`),
  ADD KEY `floor_building_id_foreign` (`building_id`);

--
-- Indexes for table `jobs`
--
ALTER TABLE `jobs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `jobs_queue_index` (`queue`);

--
-- Indexes for table `job_batches`
--
ALTER TABLE `job_batches`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `message`
--
ALTER TABLE `message`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `migrations`
--
ALTER TABLE `migrations`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `news`
--
ALTER TABLE `news`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `organizational_chart`
--
ALTER TABLE `organizational_chart`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `organization_info`
--
ALTER TABLE `organization_info`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `personal_access_tokens_token_unique` (`token`),
  ADD KEY `personal_access_tokens_tokenable_type_tokenable_id_index` (`tokenable_type`,`tokenable_id`);

--
-- Indexes for table `position`
--
ALTER TABLE `position`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `services`
--
ALTER TABLE `services`
  ADD PRIMARY KEY (`id`),
  ADD KEY `services_facility_id_foreign` (`facility_id`);

--
-- Indexes for table `sessions`
--
ALTER TABLE `sessions`
  ADD PRIMARY KEY (`id`),
  ADD KEY `sessions_user_id_index` (`user_id`),
  ADD KEY `sessions_last_activity_index` (`last_activity`);

--
-- Indexes for table `settings`
--
ALTER TABLE `settings`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `url`
--
ALTER TABLE `url`
  ADD KEY `url_faq_id_foreign` (`faq_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `users_email_unique` (`email`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `announcement`
--
ALTER TABLE `announcement`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT for table `building`
--
ALTER TABLE `building`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=3;

--
-- AUTO_INCREMENT for table `contacts`
--
ALTER TABLE `contacts`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `event`
--
ALTER TABLE `event`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- AUTO_INCREMENT for table `facility`
--
ALTER TABLE `facility`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=30;

--
-- AUTO_INCREMENT for table `failed_jobs`
--
ALTER TABLE `failed_jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `faq`
--
ALTER TABLE `faq`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=23;

--
-- AUTO_INCREMENT for table `floor`
--
ALTER TABLE `floor`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=9;

--
-- AUTO_INCREMENT for table `jobs`
--
ALTER TABLE `jobs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `message`
--
ALTER TABLE `message`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=25;

--
-- AUTO_INCREMENT for table `migrations`
--
ALTER TABLE `migrations`
  MODIFY `id` int(10) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT for table `news`
--
ALTER TABLE `news`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=21;

--
-- AUTO_INCREMENT for table `organizational_chart`
--
ALTER TABLE `organizational_chart`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `organization_info`
--
ALTER TABLE `organization_info`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- AUTO_INCREMENT for table `personal_access_tokens`
--
ALTER TABLE `personal_access_tokens`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `position`
--
ALTER TABLE `position`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=22;

--
-- AUTO_INCREMENT for table `services`
--
ALTER TABLE `services`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=26;

--
-- AUTO_INCREMENT for table `settings`
--
ALTER TABLE `settings`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT;

--
-- AUTO_INCREMENT for table `users`
--
ALTER TABLE `users`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=2;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `employee`
--
ALTER TABLE `employee`
  ADD CONSTRAINT `employee_facility_id_foreign` FOREIGN KEY (`facility_id`) REFERENCES `facility` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `employee_position_id_foreign` FOREIGN KEY (`position_id`) REFERENCES `position` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `facility`
--
ALTER TABLE `facility`
  ADD CONSTRAINT `facility_building_id_foreign` FOREIGN KEY (`building_id`) REFERENCES `building` (`id`) ON DELETE CASCADE ON UPDATE CASCADE,
  ADD CONSTRAINT `facility_floor_id_foreign` FOREIGN KEY (`floor_id`) REFERENCES `floor` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `floor`
--
ALTER TABLE `floor`
  ADD CONSTRAINT `floor_building_id_foreign` FOREIGN KEY (`building_id`) REFERENCES `building` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `services`
--
ALTER TABLE `services`
  ADD CONSTRAINT `services_facility_id_foreign` FOREIGN KEY (`facility_id`) REFERENCES `facility` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;

--
-- Constraints for table `url`
--
ALTER TABLE `url`
  ADD CONSTRAINT `url_faq_id_foreign` FOREIGN KEY (`faq_id`) REFERENCES `faq` (`id`) ON DELETE CASCADE ON UPDATE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
