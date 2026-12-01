window.BENCHMARK_DATA = {
  "lastUpdate": 1796141990016,
  "repoUrl": "https://github.com/shuvroroy/phpantom_lsp",
  "entries": {
    "PHPantom Benchmarks": [
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "62753f888e1800dda9a8e0822d8119b6d2a47f4b",
          "message": "Property and constant sharing",
          "timestamp": "2026-07-25T14:29:20+02:00",
          "tree_id": "109cefe7990e3530cac6a53340a81e38b6bec799",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/62753f888e1800dda9a8e0822d8119b6d2a47f4b"
        },
        "date": 1784993352479,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 3.888,
            "range": "± 0.129",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.047,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.118,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.16,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.245,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.286,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.156,
            "range": "± 0.020",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.205,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.127,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.058,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.053,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.077,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.298,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.152,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.337,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.082,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.05,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.127,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.125,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.1,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.222,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.157,
            "range": "± 0.025",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 6.123,
            "range": "± 0.059",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.167,
            "range": "± 0.031",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.047,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.045,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 74.194,
            "range": "± 0.668",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 1.701,
            "range": "± 0.022",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "b10603ea22fa2b04172a49083b18740bf808e75a",
          "message": "Switch all linux release builds to musl + mimalloc, add memory profiling\nfeatures, plan memory optimizations",
          "timestamp": "2026-07-26T05:17:44+02:00",
          "tree_id": "91d1f3303b0c2295947eeb95439dcb8bf9ca66d6",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/b10603ea22fa2b04172a49083b18740bf808e75a"
        },
        "date": 1785074874229,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 3.927,
            "range": "± 0.091",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.039,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.1,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.143,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.235,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.273,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.163,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.263,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.106,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.051,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.046,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.055,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.896,
            "range": "± 0.038",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.165,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.311,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.061,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.042,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.117,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.096,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.077,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.202,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.129,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 6.413,
            "range": "± 0.087",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.146,
            "range": "± 0.024",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.045,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.043,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 75.999,
            "range": "± 0.251",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 1.554,
            "range": "± 0.045",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "579bce936bc3490a19aba6487b7bc7b46a87cce9",
          "message": "Type narrowing against `@phpstan-assert`/`@psalm-assert` no longer leaks\nmemory",
          "timestamp": "2026-07-27T14:59:08+02:00",
          "tree_id": "c186c899c7211dd4d6d2eec0cd8753aaa3e86f63",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/579bce936bc3490a19aba6487b7bc7b46a87cce9"
        },
        "date": 1785170254775,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 3.03,
            "range": "± 0.03",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.029,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.077,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.111,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.185,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.208,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.921,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.797,
            "range": "± 0.025",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.08,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.038,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.034,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.042,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 4.822,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.134,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.233,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.044,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.032,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.086,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.071,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.058,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.154,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.867,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 4.664,
            "range": "± 0.064",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.875,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.035,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.033,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 56.819,
            "range": "± 0.259",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 1.166,
            "range": "± 0.034",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "shuvro.nsu.cse@gmail.com",
            "name": "Shuvro Roy",
            "username": "shuvroroy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "55dde0b659106ce6b2df1a9fbdd12c39cd60f8f2",
          "message": "Request input key completion from validation rules (#292)",
          "timestamp": "2026-07-28T19:31:05+02:00",
          "tree_id": "296b388b147d42451e6d78d49116fe787f12582c",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/55dde0b659106ce6b2df1a9fbdd12c39cd60f8f2"
        },
        "date": 1785260734054,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.253,
            "range": "± 0.111",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.039,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.1,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.147,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.242,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.285,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.241,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.47,
            "range": "± 0.03",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.103,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.05,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.046,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.055,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.991,
            "range": "± 0.258",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.153,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.312,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.059,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.041,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.113,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.098,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.077,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.2,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.119,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 6.796,
            "range": "± 0.356",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.149,
            "range": "± 0.034",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.048,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.046,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 76.56,
            "range": "± 0.764",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 1.703,
            "range": "± 0.068",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "52f7d45a3aad12294b496ebb4994fd1ff7e7584b",
          "message": "Argument checking no longer slows down quadratically with file size",
          "timestamp": "2026-07-31T10:08:35+02:00",
          "tree_id": "377846a760d6b67295774edad8c00bce2b23d882",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/52f7d45a3aad12294b496ebb4994fd1ff7e7584b"
        },
        "date": 1785510499746,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.185,
            "range": "± 0.24",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.04,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.094,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.14,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.231,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.279,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.207,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.343,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.099,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.051,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.045,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.052,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 6.542,
            "range": "± 0.028",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.14,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.322,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.052,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.042,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.115,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.086,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.069,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.195,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.073,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 5.762,
            "range": "± 0.052",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.095,
            "range": "± 0.021",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.037,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.036,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 54.854,
            "range": "± 0.607",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 1.532,
            "range": "± 0.049",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "shuvro.nsu.cse@gmail.com",
            "name": "Shuvro Roy",
            "username": "shuvroroy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "88ba719a9a297ad6bf0e392696b76d3919453428",
          "message": "Route parameter name completion",
          "timestamp": "2026-07-31T23:15:34+02:00",
          "tree_id": "72bf174c87ffbc1b14a072303908269823f91e51",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/88ba719a9a297ad6bf0e392696b76d3919453428"
        },
        "date": 1785554231751,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.325,
            "range": "± 0.266",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.047,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.108,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.148,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.234,
            "range": "± 0.022",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.29,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.136,
            "range": "± 0.032",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.216,
            "range": "± 0.101",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.116,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.057,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.052,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.071,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.419,
            "range": "± 0.04",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.144,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.336,
            "range": "± 0.023",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.068,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.05,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.13,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.114,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.085,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.213,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.098,
            "range": "± 0.02",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 5.752,
            "range": "± 0.129",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.115,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.037,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.035,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 55.96,
            "range": "± 0.319",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 1.702,
            "range": "± 0.053",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "shuvro.nsu.cse@gmail.com",
            "name": "Shuvro Roy",
            "username": "shuvroroy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "27fe59d40cb5165435416e2b658b91847df47806",
          "message": "Backing type for enum validation rules",
          "timestamp": "2026-08-01T17:00:43+02:00",
          "tree_id": "521767b4be19d3971c8aca006dd702f73cc2ef97",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/27fe59d40cb5165435416e2b658b91847df47806"
        },
        "date": 1785607351620,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.295,
            "range": "± 0.085",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.048,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.12,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.165,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.237,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.293,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.159,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.231,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.125,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.063,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.059,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.07,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.538,
            "range": "± 0.028",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.151,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.361,
            "range": "± 0.025",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.07,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.051,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.129,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.111,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.095,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.208,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.097,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 5.616,
            "range": "± 0.1",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.105,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.035,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.034,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 54.226,
            "range": "± 0.352",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 1.688,
            "range": "± 0.043",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "shuvro.nsu.cse@gmail.com",
            "name": "Shuvro Roy",
            "username": "shuvroroy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "976bb69a9d4dca6686d3b4fc687764b595f3cdc0",
          "message": "Route parameter name completion",
          "timestamp": "2026-08-01T20:51:44+02:00",
          "tree_id": "1c07c72716da06536260f1f0c9f97f0c64195174",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/976bb69a9d4dca6686d3b4fc687764b595f3cdc0"
        },
        "date": 1785612076660,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.18,
            "range": "± 0.15",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.054,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.108,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.155,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.243,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.293,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.175,
            "range": "± 0.026",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.314,
            "range": "± 0.038",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.12,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.061,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.059,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.072,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.595,
            "range": "± 0.03",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.145,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.35,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.072,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.052,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.131,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.112,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.096,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.214,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.112,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 5.848,
            "range": "± 0.226",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.111,
            "range": "± 0.024",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.036,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.035,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 56.695,
            "range": "± 0.392",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 1.71,
            "range": "± 0.062",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "8a172e437457592ade5bf530d6ce3443082d3ade",
          "message": "fix: exclude relationship builder methods from virtual properties",
          "timestamp": "2026-08-01T21:33:37+02:00",
          "tree_id": "ff224df83c622b2d169d6bb8dc7b4550f823b7e9",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/8a172e437457592ade5bf530d6ce3443082d3ade"
        },
        "date": 1785613550521,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.258,
            "range": "± 0.196",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.053,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.113,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.157,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.244,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.296,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.163,
            "range": "± 0.031",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.276,
            "range": "± 0.092",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.125,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.067,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.055,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.075,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.593,
            "range": "± 0.054",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.15,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.364,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.069,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.051,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.132,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.117,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.093,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.21,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.101,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 5.663,
            "range": "± 0.041",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.114,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.035,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.035,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 54.733,
            "range": "± 0.466",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 1.71,
            "range": "± 0.047",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "cdwhite3@pm.me",
            "name": "Caleb White",
            "username": "calebdw"
          },
          "committer": {
            "email": "cdwhite3@pm.me",
            "name": "Caleb White",
            "username": "calebdw"
          },
          "distinct": true,
          "id": "b9d0da90554862fe867d6e3b3ca00139f53856cf",
          "message": "docs: update nvim installation instructions\n\nCloses #310",
          "timestamp": "2026-08-01T19:01:44-05:00",
          "tree_id": "ef31ad51851e08623dbed919c501fe3669c0bd31",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/b9d0da90554862fe867d6e3b3ca00139f53856cf"
        },
        "date": 1785649627654,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.344,
            "range": "± 0.2",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.049,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.102,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.145,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.238,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.291,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.159,
            "range": "± 0.041",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.262,
            "range": "± 0.119",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.117,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.056,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.051,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.063,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.815,
            "range": "± 0.102",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.148,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.333,
            "range": "± 0.022",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.063,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.048,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.125,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.111,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.085,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.21,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.086,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 5.657,
            "range": "± 0.075",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.108,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.036,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.035,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 56.854,
            "range": "± 0.676",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 1.675,
            "range": "± 0.049",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "329f1112e7f91099cf912f1cf577983ce4c212fd",
          "message": "A long `??` chain or a deeply nested ternary still resolves",
          "timestamp": "2026-08-03T11:36:34+02:00",
          "tree_id": "ace84829305c783a24aa3ed8e586e84e4108e454",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/329f1112e7f91099cf912f1cf577983ce4c212fd"
        },
        "date": 1785767848546,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.466,
            "range": "± 0.101",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.042,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.103,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.155,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.255,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.288,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.252,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.431,
            "range": "± 0.062",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.104,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.056,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.052,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.056,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 6.142,
            "range": "± 0.035",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.18,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.356,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.059,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.047,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.129,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.092,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.072,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.205,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.179,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 6.724,
            "range": "± 0.114",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.194,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.041,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.04,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 51.657,
            "range": "± 0.343",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 1.757,
            "range": "± 0.036",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "19a485120e946efd3ba46efbe8d3946b0977327e",
          "message": "Included route file paths behind a local variable are now resolved",
          "timestamp": "2026-08-07T19:47:58+02:00",
          "tree_id": "a6cca38c598e90ddf2c6f7ce33f907a829119dbf",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/19a485120e946efd3ba46efbe8d3946b0977327e"
        },
        "date": 1786126575253,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 2.297,
            "range": "± 0.07",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.024,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.051,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.075,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.124,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.139,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.599,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.155,
            "range": "± 0.032",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.051,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.031,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.028,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.028,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 2.802,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.092,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.179,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.03,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.026,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.067,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.042,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.035,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.115,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.648,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 3.629,
            "range": "± 0.083",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.641,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.022,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.022,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 27.6,
            "range": "± 0.118",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.95,
            "range": "± 0.02",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "27fc2c19c7e28319b404defb9b7d217229434c7a",
          "message": "`analyze` reports the same diagnostics on every run",
          "timestamp": "2026-08-08T04:17:56+02:00",
          "tree_id": "4d1c83baedcdc73839d98bd4474cd8cb299a81e8",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/27fc2c19c7e28319b404defb9b7d217229434c7a"
        },
        "date": 1786159646167,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 3.77,
            "range": "± 0.101",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.039,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.088,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.131,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.216,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.236,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.013,
            "range": "± 0.027",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.98,
            "range": "± 0.116",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.087,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.049,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.046,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.047,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.004,
            "range": "± 0.11",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.175,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.307,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.053,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.045,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.119,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.074,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.062,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.166,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.972,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 5.67,
            "range": "± 0.048",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.99,
            "range": "± 0.023",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.036,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.035,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 40.013,
            "range": "± 0.27",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 1.525,
            "range": "± 0.043",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "99b5e44b37003a5e1be5ed0e75976e53e2750a2f",
          "message": "Update priority tasks",
          "timestamp": "2026-08-08T05:36:39+02:00",
          "tree_id": "2da42c4415ae172b5b447f3dcb4157d31acfede3",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/99b5e44b37003a5e1be5ed0e75976e53e2750a2f"
        },
        "date": 1786160963705,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 3.157,
            "range": "± 0.056",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.03,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.074,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.111,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.184,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.218,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.949,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.842,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.079,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.039,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.035,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.039,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 4.769,
            "range": "± 0.03",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.121,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.266,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.042,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.032,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.091,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.067,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.055,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.151,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.833,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 4.446,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.846,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.029,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.028,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 40.614,
            "range": "± 0.19",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 1.255,
            "range": "± 0.05",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "e6ce00540fc603f6242ccd1fef5f83ce49b6606b",
          "message": "A container call through the `App` facade resolves when it is chained\ndirectly",
          "timestamp": "2026-08-08T05:40:25+02:00",
          "tree_id": "25ba27d4d5392e6e4d5092d19e39a342272b7468",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/e6ce00540fc603f6242ccd1fef5f83ce49b6606b"
        },
        "date": 1786161550748,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.14,
            "range": "± 0.212",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.037,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.095,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.139,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.234,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.284,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.224,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.403,
            "range": "± 0.022",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.101,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.05,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.045,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.05,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 6.313,
            "range": "± 0.038",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.164,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.331,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.053,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.04,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.114,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.086,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.07,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.195,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.079,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 5.739,
            "range": "± 0.036",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.095,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.036,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.035,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 52.562,
            "range": "± 0.326",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 1.602,
            "range": "± 0.044",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "671b5a02da4485e11b369186ffd76565f993e71a",
          "message": "A check on a method call narrows the call, not just a variable",
          "timestamp": "2026-08-10T07:33:45+02:00",
          "tree_id": "9702408e50e8f38fd997bc22b3558b15aadc209d",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/671b5a02da4485e11b369186ffd76565f993e71a"
        },
        "date": 1786342785222,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.203,
            "range": "± 0.106",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.05,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.11,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.157,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.241,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.287,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.198,
            "range": "± 0.031",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.286,
            "range": "± 0.026",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.142,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.064,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.058,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.076,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.491,
            "range": "± 0.028",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.149,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.395,
            "range": "± 0.021",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.072,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.051,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.126,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.113,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.099,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.219,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.1,
            "range": "± 0.023",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 5.598,
            "range": "± 0.024",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.116,
            "range": "± 0.027",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.036,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.034,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 54.817,
            "range": "± 0.254",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 2.247,
            "range": "± 0.069",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "caa56651660660b55c0d309a8bedd2e0756815a9",
          "message": "A check on `$a->value` no longer keeps narrowing it after `$a` itself is\nreplaced",
          "timestamp": "2026-08-11T05:31:51+02:00",
          "tree_id": "10bf24e720b2d1552406a9cb3f6d04c4239246c2",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/caa56651660660b55c0d309a8bedd2e0756815a9"
        },
        "date": 1786443486059,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.084,
            "range": "± 0.337",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.038,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.096,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.143,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.241,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.286,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.242,
            "range": "± 0.026",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.42,
            "range": "± 0.02",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.114,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.05,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.046,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.051,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 6.474,
            "range": "± 0.034",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.162,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.341,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.056,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.04,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.117,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.09,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.07,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.203,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.109,
            "range": "± 0.026",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 5.961,
            "range": "± 0.241",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.118,
            "range": "± 0.02",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.037,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.036,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 57.32,
            "range": "± 0.348",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 2.064,
            "range": "± 0.019",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "92e0d51b7e3d8f1d785a8675210b027eea8b9278",
          "message": "by-ref out-parameters are non-null after the call",
          "timestamp": "2026-08-14T05:57:58+02:00",
          "tree_id": "251c6d3b90473c3c2493010d3e2f260aa896d549",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/92e0d51b7e3d8f1d785a8675210b027eea8b9278"
        },
        "date": 1786714504362,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.238,
            "range": "± 0.218",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.04,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.098,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.147,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.244,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.281,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.238,
            "range": "± 0.02",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.397,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.115,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.05,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.046,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.052,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 6.15,
            "range": "± 0.064",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.171,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.362,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.055,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.043,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.126,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.086,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.071,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.212,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.188,
            "range": "± 0.026",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 6.515,
            "range": "± 0.037",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.194,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.042,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.041,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 50.658,
            "range": "± 0.161",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 2.796,
            "range": "± 0.018",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "fab739b2448877e3e62642856255c08cd406e9ef",
          "message": "Fix a couple of issues with constants",
          "timestamp": "2026-08-14T16:59:16+02:00",
          "tree_id": "06e8f9f63f86bce66ec966c65bb2334662780581",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/fab739b2448877e3e62642856255c08cd406e9ef"
        },
        "date": 1786720950372,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.27,
            "range": "± 0.263",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.047,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.11,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.153,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.24,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.296,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.177,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.284,
            "range": "± 0.027",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.143,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.062,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.055,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.072,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.519,
            "range": "± 0.107",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.151,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.36,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.07,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.052,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.129,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.121,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.095,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.22,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.132,
            "range": "± 0.027",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 5.82,
            "range": "± 0.039",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.134,
            "range": "± 0.028",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.036,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.035,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 66.275,
            "range": "± 0.317",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 2.871,
            "range": "± 0.015",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "bf399a89d4a443535bd977a6756115a604be6a53",
          "message": "A `Stringable` object passed to a `string` parameter is checked against\nthe file's `strict_types` setting",
          "timestamp": "2026-08-15T08:06:08+02:00",
          "tree_id": "ac5ea05d29dce3fe3b8e89d468547bd9d9ff77f0",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/bf399a89d4a443535bd977a6756115a604be6a53"
        },
        "date": 1786774772479,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.306,
            "range": "± 0.132",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.044,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.109,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.159,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.248,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.297,
            "range": "± 0.022",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.191,
            "range": "± 0.02",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.481,
            "range": "± 0.086",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.139,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.062,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.052,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.062,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.462,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.146,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.363,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.077,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.047,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.128,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.104,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.089,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.224,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.114,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 5.643,
            "range": "± 0.136",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.118,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.036,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.036,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 62.592,
            "range": "± 0.28",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 2.745,
            "range": "± 0.014",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "97a422af93ea2e41bfd55a89210f10487640227d",
          "message": "A standalone `@var` cast above `return` is honoured",
          "timestamp": "2026-08-15T08:28:00+02:00",
          "tree_id": "621aa5b24f89d452d1aeafe65b76cbb2380c3496",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/97a422af93ea2e41bfd55a89210f10487640227d"
        },
        "date": 1786781228405,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.598,
            "range": "± 0.108",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.05,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.112,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.157,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.251,
            "range": "± 0.02",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.283,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.207,
            "range": "± 0.065",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.328,
            "range": "± 0.053",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.149,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.064,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.057,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.064,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.54,
            "range": "± 0.035",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.154,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.37,
            "range": "± 0.044",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.076,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.051,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.124,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.116,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.107,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.22,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.125,
            "range": "± 0.023",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 5.832,
            "range": "± 0.175",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.123,
            "range": "± 0.022",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.037,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.035,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 64.014,
            "range": "± 1.469",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 2.812,
            "range": "± 0.041",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "1d056bc51ade82b5fba52d7e7c5e75a63c600be7",
          "message": "Editing a service provider takes effect immediately",
          "timestamp": "2026-08-16T07:18:42+02:00",
          "tree_id": "23e6190922111ffc3f1540826149289bc73cb6ce",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/1d056bc51ade82b5fba52d7e7c5e75a63c600be7"
        },
        "date": 1786861114976,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.721,
            "range": "± 0.346",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.038,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.099,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.148,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.249,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.28,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.27,
            "range": "± 0.051",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.467,
            "range": "± 0.023",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.116,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.055,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.049,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.05,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 6.931,
            "range": "± 0.05",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.175,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.387,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.054,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.044,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.126,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.091,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.073,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.21,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.177,
            "range": "± 0.02",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 6.559,
            "range": "± 0.108",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.181,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.043,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.041,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 60.187,
            "range": "± 0.26",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 2.944,
            "range": "± 0.016",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": false,
          "id": "1b2705869265c17c098eeb0ec73d9ed4c7ef1146",
          "message": "A non-Laravel project's own `config()`, `route()`, `view()`, `__()`, or\n`trans()` function no longer hovers, navigates, or renames as a Laravel\nstring key",
          "timestamp": "2026-08-16T19:21:34+02:00",
          "tree_id": "b159658533d1fc800f451a78ef98e643a4652c9b",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/1b2705869265c17c098eeb0ec73d9ed4c7ef1146"
        },
        "date": 1786903471176,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.44,
            "range": "± 0.092",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.039,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.097,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.143,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.234,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.286,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.231,
            "range": "± 0.025",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.393,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.112,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.051,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.046,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.051,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 6.146,
            "range": "± 0.029",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.157,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.344,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.055,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.041,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.118,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.092,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.075,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.203,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.111,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 5.928,
            "range": "± 0.07",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.127,
            "range": "± 0.028",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.038,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.036,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 66.812,
            "range": "± 0.5",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 2.537,
            "range": "± 0.014",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "77878bb055c3d298ea7c7c35e35a473c269c9f15",
          "message": "A route under a dynamic group prefix is no longer flagged as unknown",
          "timestamp": "2026-08-17T21:23:49+02:00",
          "tree_id": "fa1a2f982db460331a9ae768059863a7d91332f8",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/77878bb055c3d298ea7c7c35e35a473c269c9f15"
        },
        "date": 1787066814280,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 2.51,
            "range": "± 0.065",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.024,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.053,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.077,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.127,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.142,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.631,
            "range": "± 0.02",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.238,
            "range": "± 0.052",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.06,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.031,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.029,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.029,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 2.981,
            "range": "± 0.166",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.101,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.183,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.031,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.027,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.069,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.046,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.038,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.124,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.682,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 3.943,
            "range": "± 0.12",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.665,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.022,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.021,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 33.404,
            "range": "± 0.952",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 1.552,
            "range": "± 0.031",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "533ef884630924b774a2d74ac3d6050f7b3fbce0",
          "message": "Bump version to 0.10.0",
          "timestamp": "2026-08-20T02:59:57+02:00",
          "tree_id": "b90ca259a1428baf1cf2ed8b0075c2568b0c65f4",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/533ef884630924b774a2d74ac3d6050f7b3fbce0"
        },
        "date": 1787209868321,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 3.385,
            "range": "± 0.041",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.037,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.083,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.121,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.195,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.218,
            "range": "± 0.035",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.9,
            "range": "± 0.029",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.821,
            "range": "± 0.099",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.092,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.045,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.043,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.047,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 3.554,
            "range": "± 0.021",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.183,
            "range": "± 0.024",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.247,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.052,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.043,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.111,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.069,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.06,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.144,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.868,
            "range": "± 0.074",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 5.084,
            "range": "± 0.246",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.876,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.03,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.029,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 106.525,
            "range": "± 4.117",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 2.28,
            "range": "± 0.074",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "cdwhite3@pm.me",
            "name": "Caleb White",
            "username": "calebdw"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "6a4c95b0f9497edb13ce54f014a7860d3c766b2c",
          "message": "feat: move classes and namespaces from the command line\n\nRenaming a class's FQN or a namespace segment already moves the files\nand rewrites the references across a project, but only through\ntextDocument/rename, which needs a cursor position and hands the\nresulting WorkspaceEdit to an editor to apply. That leaves the bulk\ncase — a migration script, a pre-commit hook, an agent working through\na list of classes — with no way in short of driving an editor.\n\n`phpantom_lsp move FROM TO` exposes the same engine headlessly. Either\nside accepts a fully-qualified name or a Composer PSR-4 path, so a\nclass or a whole namespace can be named however the caller already has\nit to hand, and `--dry-run --format json` gives a validation-only form\nfor scripts.\n\nTwo cursor-free planners drive the existing rename builders rather than\nduplicating them, and the CLI applies the WorkspaceEdit itself: every\nfile is read and every edit computed in memory, and every destination\nchecked, before anything is written, so a refused move leaves the tree\nexactly as it was.\n\nMoving a class into a namespace no PSR-4 mapping covers rewrites the\ndeclaration but cannot take the file with it, leaving the class\nsomewhere the autoloader will not find it. Reporting that as a plain\nsuccess would hand a script a quietly broken project, so it is called\nout on stderr and in the JSON output instead.",
          "timestamp": "2026-09-01T21:16:50+02:00",
          "tree_id": "fac670182d27639b39b6eabaf4a9121d9b84ecb7",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/6a4c95b0f9497edb13ce54f014a7860d3c766b2c"
        },
        "date": 1788451490412,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.43,
            "range": "± 0.385",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.039,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.1,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.147,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.239,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.281,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.231,
            "range": "± 0.024",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.43,
            "range": "± 0.02",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.12,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.051,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.045,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.053,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 6.101,
            "range": "± 0.051",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.159,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.335,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.06,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.041,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.116,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.103,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.084,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.206,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.127,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 6.92,
            "range": "± 0.378",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.143,
            "range": "± 0.042",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.036,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.035,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 94.176,
            "range": "± 0.964",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 2.617,
            "range": "± 0.078",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "cdwhite3@pm.me",
            "name": "Caleb White",
            "username": "calebdw"
          },
          "committer": {
            "email": "cdwhite3@pm.me",
            "name": "Caleb White",
            "username": "calebdw"
          },
          "distinct": true,
          "id": "9c3f121059da6b9a8c3d1e910a6cdfe06cb17b66",
          "message": "test: distinguish import class quick fixes",
          "timestamp": "2026-09-03T12:56:29-05:00",
          "tree_id": "177c385111e4e7788b33169cc70d9b5dafe7d907",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/9c3f121059da6b9a8c3d1e910a6cdfe06cb17b66"
        },
        "date": 1788529603276,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.468,
            "range": "± 0.158",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.038,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.103,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.149,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.241,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.292,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.249,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.476,
            "range": "± 0.067",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.12,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.052,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.047,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.054,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 6.042,
            "range": "± 0.079",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.177,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.336,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.06,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.041,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.114,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.105,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.085,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.206,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.12,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 6.269,
            "range": "± 0.205",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.132,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.037,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.035,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 83.331,
            "range": "± 0.851",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 2.523,
            "range": "± 0.03",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "petr@mediasolution.cz",
            "name": "petrovo-as",
            "username": "petrovo-as"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "8e3a29d9e9cc8c389c5d8e8183e1eabea35501b1",
          "message": "Report a `private` or `protected` member reached from outside its scope\n\nPHP resolves a member access to a declaration first and enforces that\ndeclaration's visibility second, so reading a private property from\noutside its class is a fatal error rather than a missing member. Neither\nwas reported.\n\nThe check runs inside the unknown-member walk, which has already\nresolved the subject expression to a class. It looks the member up in\nthe raw declarations — the class as parsed, then its traits, then its\nancestors — rather than in the merged class, because the inheritance\nmerge drops a parent's private members and would make them look absent\ninstead of unreachable. Walking the raw chain is also what supplies the\ndeclaring class, which is the scope `private` and `protected` are\nmeasured against: a member declared on a shared parent stays reachable\nfrom every branch below it while one declared on a sibling does not.\n\nProperties, methods, class constants, and static properties are checked.\nNothing is reported unless a declaration is positively found and\npositively out of reach, so an unresolvable ancestor, a virtual member,\nor a class the loader cannot produce end in silence. A class declaring\n`__get`, `__set`, `__call`, or `__callStatic` anywhere in its hierarchy\nanswers for members the caller cannot see directly and is left alone, as\nis a trait body, whose host class is unknown, and a `@see` tag, which\ndocuments a member rather than reading one.\n\nCo-Authored-By: Claude Opus 5 <noreply@anthropic.com>",
          "timestamp": "2026-09-07T04:01:36+02:00",
          "tree_id": "359850c515b8170f8ace33cd13d2a02d35f5d967",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/8e3a29d9e9cc8c389c5d8e8183e1eabea35501b1"
        },
        "date": 1788756483863,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.464,
            "range": "± 0.079",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.047,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.112,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.165,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.252,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.284,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.177,
            "range": "± 0.038",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.297,
            "range": "± 0.085",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.154,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.064,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.058,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.075,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.524,
            "range": "± 0.141",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.163,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.368,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.082,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.049,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.132,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.122,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.112,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.224,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.135,
            "range": "± 0.03",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 5.804,
            "range": "± 0.045",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.133,
            "range": "± 0.022",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.036,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.035,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 88.756,
            "range": "± 1.657",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 2.723,
            "range": "± 0.07",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "33718a607552423c90ce2aaf21cca56ab2d518a2",
          "message": "Formatting from the command line",
          "timestamp": "2026-09-09T02:59:13+02:00",
          "tree_id": "dfff9f2425c132d6158b01affcfc69878ef8e7a6",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/33718a607552423c90ce2aaf21cca56ab2d518a2"
        },
        "date": 1788929784143,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 3.4,
            "range": "± 0.258",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.05,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.103,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.143,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.218,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.224,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.933,
            "range": "± 0.042",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.801,
            "range": "± 0.08",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.099,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.06,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.057,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.059,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 3.547,
            "range": "± 0.141",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.169,
            "range": "± 0.048",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.253,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.068,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.06,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.12,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.087,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.08,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.145,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.879,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 5.073,
            "range": "± 0.225",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.864,
            "range": "± 0.047",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.03,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.029,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 56.429,
            "range": "± 2.257",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 2.062,
            "range": "± 0.081",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "06a64171d2ac8a3181eb6dc44895f3cd87d17313",
          "message": "Improve Blade formatting",
          "timestamp": "2026-09-09T13:29:10+02:00",
          "tree_id": "1506e7548167425e8f75c269c84e8d51925de0ae",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/06a64171d2ac8a3181eb6dc44895f3cd87d17313"
        },
        "date": 1788964578204,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.386,
            "range": "± 0.085",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.049,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.115,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.164,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.237,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.289,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.167,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.279,
            "range": "± 0.085",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.15,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.065,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.052,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.077,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.251,
            "range": "± 0.024",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.157,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.352,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.08,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.053,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.126,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.127,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.107,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.223,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.118,
            "range": "± 0.024",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 5.668,
            "range": "± 0.051",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.12,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.036,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.035,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 78.839,
            "range": "± 0.356",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 2.506,
            "range": "± 0.019",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "1f0ed989a621c998288790033641a2b185be4a01",
          "message": "More refactoring",
          "timestamp": "2026-09-16T09:42:08+02:00",
          "tree_id": "68ab4503919f8cd04559a716e8769c571ec64830",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/1f0ed989a621c998288790033641a2b185be4a01"
        },
        "date": 1789759588861,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 3.799,
            "range": "± 0.166",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.03,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.079,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.116,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.187,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.227,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.972,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.958,
            "range": "± 0.102",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.096,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.04,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.035,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.041,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 4.801,
            "range": "± 0.192",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.142,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.257,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.047,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.031,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.09,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.081,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.065,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.161,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.872,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 4.698,
            "range": "± 0.042",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.888,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.028,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.027,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 69.099,
            "range": "± 0.454",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 1.941,
            "range": "± 0.089",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "f5c1b8411db7967c7976486d72d23f7cd8a1de1d",
          "message": "Some additional refactoring",
          "timestamp": "2026-09-20T11:50:52+02:00",
          "tree_id": "a9f4f2a3ea3936c67c08e0ad1435f67bf46aaf54",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/f5c1b8411db7967c7976486d72d23f7cd8a1de1d"
        },
        "date": 1789919473735,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.471,
            "range": "± 0.341",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.038,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.103,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.146,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.244,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.286,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.255,
            "range": "± 0.026",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.448,
            "range": "± 0.05",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.12,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.051,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.045,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.053,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 6.098,
            "range": "± 0.069",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.166,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.338,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.06,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.041,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.117,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.103,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.081,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.207,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.131,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 6.231,
            "range": "± 0.091",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.133,
            "range": "± 0.024",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.037,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.036,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 91.151,
            "range": "± 2.047",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 2.483,
            "range": "± 0.036",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "shuvro.nsu.cse@gmail.com",
            "name": "Shuvro Roy",
            "username": "shuvroroy"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "47c6b37948ee49edf58f70ad9fbe0f5e4ad16f7d",
          "message": "feat(laravel): infer string keys for UUID and ULID models\n\nRecognize HasUuids and HasUlids through composed traits and parent models when resolving implicit primary keys. Preserve existing property precedence and custom key names.\n\nAdd provider and LSP regression tests, Laravel demos with runtime assertions, and changelog documentation. Remove the completed backlog item.",
          "timestamp": "2026-09-24T14:42:18+02:00",
          "tree_id": "458ad11da7221599890bfa6ced6c1000fd8163f6",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/47c6b37948ee49edf58f70ad9fbe0f5e4ad16f7d"
        },
        "date": 1790263591808,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.64,
            "range": "± 0.095",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.047,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.114,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.151,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.241,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.301,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.21,
            "range": "± 0.031",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.29,
            "range": "± 0.027",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.148,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.057,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.056,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.076,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.504,
            "range": "± 0.035",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.159,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.339,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.091,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.048,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.119,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.11,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.094,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.239,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.19,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 5.984,
            "range": "± 0.102",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.199,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.037,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.036,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 42.558,
            "range": "± 0.606",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 2.716,
            "range": "± 0.029",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "sidux@users.noreply.github.com",
            "name": "sidux",
            "username": "sidux"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "025f42aaf9823f6eb26c3f60f02cb6b22b9d966e",
          "message": "feat(php): Add implementation CodeLens\n\nInterfaces and abstract classes, and the methods they declare, show a\nclickable implementation count that lists every implementation, including\nmethods inherited unchanged or supplied by a trait. The count is worked out\nfrom class metadata and the locations are resolved lazily, like the\nreference lens. It replaces the read-only implementation-count inlay hint.",
          "timestamp": "2026-09-27T23:41:20+02:00",
          "tree_id": "2b8eafaa8a4b0952a52acc561262125e9957830b",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/025f42aaf9823f6eb26c3f60f02cb6b22b9d966e"
        },
        "date": 1790552098275,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 3.54,
            "range": "± 0.027",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.03,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.074,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.111,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.181,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.225,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.965,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.893,
            "range": "± 0.028",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.093,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.039,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.035,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.042,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 4.766,
            "range": "± 0.128",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.119,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.249,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.045,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.032,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.09,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.07,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.055,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.172,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.919,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 5.098,
            "range": "± 0.089",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.923,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.031,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.03,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 44.708,
            "range": "± 0.316",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 2.03,
            "range": "± 0.078",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "a62f0aa6d2228d672398d0346e4dda00c5fc6efe",
          "message": "Indexing Blade templates with no DocBlock is now much faster",
          "timestamp": "2026-10-06T15:44:09+02:00",
          "tree_id": "ad598179cc13a59ef1aba832a6e42da986e7b301",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/a62f0aa6d2228d672398d0346e4dda00c5fc6efe"
        },
        "date": 1791301276907,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.461,
            "range": "± 0.132",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.047,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.113,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.164,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.243,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.299,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.184,
            "range": "± 0.028",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.249,
            "range": "± 0.071",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.144,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.059,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.055,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.08,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.278,
            "range": "± 0.025",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.151,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.358,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.071,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.053,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.13,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.105,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.099,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.234,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.151,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 5.84,
            "range": "± 0.025",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.165,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.04,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.039,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 44.606,
            "range": "± 0.195",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 2.659,
            "range": "± 0.059",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "1756b1f920c1290d4c4fdd4d2c902fad53a75cd3",
          "message": "Bump to 0.11.1",
          "timestamp": "2026-10-07T06:12:28+02:00",
          "tree_id": "fe2524294a5edacae678d37ce0aa33a2363f8ae4",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/1756b1f920c1290d4c4fdd4d2c902fad53a75cd3"
        },
        "date": 1791350598552,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 3.404,
            "range": "± 0.075",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.03,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.078,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.109,
            "range": "± 0.02",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.185,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.223,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.956,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.862,
            "range": "± 0.042",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.095,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.04,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.036,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.043,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 4.737,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.137,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.262,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.046,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.033,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.09,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.059,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.047,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.167,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.884,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 4.932,
            "range": "± 0.111",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.896,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.031,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.03,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 41.935,
            "range": "± 0.62",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 1.941,
            "range": "± 0.096",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "1b823bd3a4b84f49c13d54efbe1bc8fbe3251451",
          "message": "Fix benchmark logging",
          "timestamp": "2026-10-12T05:10:00+02:00",
          "tree_id": "af406afeea28c184ac34229ceb96a0ed8eac13b4",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/1b823bd3a4b84f49c13d54efbe1bc8fbe3251451"
        },
        "date": 1791778003370,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.067,
            "range": "± 0.334",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.03,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.076,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.11,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.181,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.218,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.962,
            "range": "± 0.02",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.877,
            "range": "± 0.023",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.089,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.04,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.036,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.041,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 4.644,
            "range": "± 0.141",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.122,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.257,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.044,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.032,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.089,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.054,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.042,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.161,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.87,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 4.948,
            "range": "± 0.077",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.893,
            "range": "± 0.029",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.801,
            "range": "± 0.042",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.315,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 15.137,
            "range": "± 0.212",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.634,
            "range": "± 0.036",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.053,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.051,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.202,
            "range": "± 0.010",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.05,
            "range": "± 0.010",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.034,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.107,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.054,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.261,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.352,
            "range": "± 0.009",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "c3a4be436ee1f7a59dbfe5bd5ba5ac7abac56e58",
          "message": "Update Mago",
          "timestamp": "2026-10-12T06:27:30+02:00",
          "tree_id": "e54f7aefa82cd37005aff593fb2fd55984eb3673",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/c3a4be436ee1f7a59dbfe5bd5ba5ac7abac56e58"
        },
        "date": 1791780493547,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.641,
            "range": "± 0.153",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.052,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.106,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.159,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.249,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.287,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.173,
            "range": "± 0.023",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.276,
            "range": "± 0.053",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.142,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.062,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.058,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.072,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.296,
            "range": "± 0.029",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.147,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.36,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.075,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.049,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.125,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.085,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.068,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.228,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.134,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 6.044,
            "range": "± 0.303",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.152,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 1.108,
            "range": "± 0.043",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.445,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 19.437,
            "range": "± 0.441",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.842,
            "range": "± 0.02",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.086,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.084,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.335,
            "range": "± 0.033",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.088,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.051,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.152,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.08,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.353,
            "range": "± 0.029",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.441,
            "range": "± 0.011",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "441772b3e7d933b3c73f0dc869031ae59c41536e",
          "message": "Fix a few laravel issues",
          "timestamp": "2026-10-12T07:06:44+02:00",
          "tree_id": "8433c4434fe4f750227e94c134b5203e54b31f43",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/441772b3e7d933b3c73f0dc869031ae59c41536e"
        },
        "date": 1791782681145,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.421,
            "range": "± 0.048",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.048,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.116,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.157,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.239,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.282,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.155,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.264,
            "range": "± 0.059",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.141,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.063,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.057,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.073,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.291,
            "range": "± 0.034",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.148,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.353,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.075,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.05,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.121,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.092,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.071,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.229,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.142,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 5.751,
            "range": "± 0.031",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.144,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 1.067,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.431,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 18.275,
            "range": "± 0.158",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.849,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.087,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.085,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.296,
            "range": "± 0.032",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.084,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.053,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.144,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.079,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.337,
            "range": "± 0.024",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.432,
            "range": "± 0.004",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "pierre@janalis.com",
            "name": "phcorp",
            "username": "phcorp"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "30b1ba0e0b33abc104cbb175882630b1e47c1ed6",
          "message": "Check an invoked property against its value, not a same-named method",
          "timestamp": "2026-10-13T05:50:38+02:00",
          "tree_id": "afbdcb018ff82ada341f50df63dd49000ecf08cb",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/30b1ba0e0b33abc104cbb175882630b1e47c1ed6"
        },
        "date": 1791907583064,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 2.725,
            "range": "± 0.094",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.027,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.055,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.081,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.134,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.147,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.65,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.266,
            "range": "± 0.047",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.061,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.034,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.031,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.031,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 2.901,
            "range": "± 0.045",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.1,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.194,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.033,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.029,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.074,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.033,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.03,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.124,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.696,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 3.891,
            "range": "± 0.483",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.702,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.579,
            "range": "± 0.033",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.243,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 10.706,
            "range": "± 0.613",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.527,
            "range": "± 0.034",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.038,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.037,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.149,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.037,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.03,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.069,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.043,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.198,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.263,
            "range": "± 0.006",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "fbcdd072d937a39a8069211974f7c09f5de240a8",
          "message": "Files with Windows line endings",
          "timestamp": "2026-10-18T10:14:25+02:00",
          "tree_id": "c51162337f152a5d71fea274194ff84b73b33e8a",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/fbcdd072d937a39a8069211974f7c09f5de240a8"
        },
        "date": 1792313279133,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.711,
            "range": "± 0.334",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.048,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.115,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.165,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.251,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.303,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.214,
            "range": "± 0.033",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.323,
            "range": "± 0.027",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.132,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.057,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.057,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.073,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.36,
            "range": "± 0.047",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.159,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.335,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.071,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.052,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.125,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.098,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.074,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.221,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.06,
            "range": "± 0.02",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 4.845,
            "range": "± 0.11",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.059,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 1.016,
            "range": "± 0.036",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.343,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 7.827,
            "range": "± 0.128",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.83,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.1,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.09,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.341,
            "range": "± 0.029",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.09,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.052,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.146,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.08,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.337,
            "range": "± 0.029",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.441,
            "range": "± 0.004",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "2da4ab3233c5d4c01acda61915188360b8162829",
          "message": "Fix lint",
          "timestamp": "2026-10-21T17:59:50+02:00",
          "tree_id": "1db4ddf2653988716e85ef8d2fb65ba7ee826b73",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/2da4ab3233c5d4c01acda61915188360b8162829"
        },
        "date": 1792676744953,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.627,
            "range": "± 0.298",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.036,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.118,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.156,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.265,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.364,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.554,
            "range": "± 0.052",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 3.132,
            "range": "± 0.075",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.133,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.046,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.04,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.065,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.329,
            "range": "± 0.036",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.14,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.318,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.07,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.04,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.113,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.082,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.063,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.223,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.041,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 4.804,
            "range": "± 0.095",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.045,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 1.004,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.34,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 7.653,
            "range": "± 0.172",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.822,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.094,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.08,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.324,
            "range": "± 0.021",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.098,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.036,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.143,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.068,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.351,
            "range": "± 0.021",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.437,
            "range": "± 0.006",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "8c0704a3da4467c8bc543e75674a5ea4a24ae3d4",
          "message": "Stub packages installed with Composer",
          "timestamp": "2026-10-25T21:55:40+01:00",
          "tree_id": "738257156c80de05412e4c70a3da9f605fca4264",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/8c0704a3da4467c8bc543e75674a5ea4a24ae3d4"
        },
        "date": 1792992279726,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 3.019,
            "range": "± 0.051",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.029,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.084,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.128,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.226,
            "range": "± 0.022",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.286,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.27,
            "range": "± 0.038",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.528,
            "range": "± 0.1",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.096,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.037,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.033,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.043,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 4.715,
            "range": "± 0.094",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.143,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.263,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.046,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.031,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.09,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.051,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.04,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.157,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.823,
            "range": "± 0.048",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 3.976,
            "range": "± 0.216",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.804,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.758,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.265,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 6.257,
            "range": "± 0.199",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.613,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.064,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.055,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.216,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.054,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.032,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.101,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.054,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.27,
            "range": "± 0.033",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.365,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/service_id_php",
            "value": 0.25,
            "range": "± 0.010",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/translation_key_php",
            "value": 0.585,
            "range": "± 0.023",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_php",
            "value": 0.269,
            "range": "± 0.024",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/template_name_php",
            "value": 0.242,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_twig",
            "value": 0.209,
            "range": "± 0.003",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "aarondoom@cookiedoom.com",
            "name": "Aaron Doom",
            "username": "SuperFes"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "0b23addf79d9aab573e7ea391a7bb82e4017c282",
          "message": "Decline a stale inlay hint request instead of answering it with nothing\n\nThe symbol map a file's hints are read from is rebuilt on a background\ntask, so a request arriving between a keystroke and that rebuild was\nanswered with offsets describing the previous text: labels landed inside\nthe arguments they name, and because the visible range was measured\nagainst the newer text while the hints were not, the following call's\nhints were pulled onto the edited line and drawn twice.\n\n`handle_inlay_hints` now declines that request. Returning `Ok(None)` for\nit is not enough on its own -- a null result is indistinguishable from\n\"no hints here\", so a client replaces the labels it is showing with an\nempty set and the line stays bare until something re-pulls it. Answering\n`ContentModified` says what actually happened, and a client that\nunderstands it keeps what it has and re-pulls on the `inlayHint/refresh`\nsent once the rebuild commits.\n\nNo content to work from, or a blocking task that died, still answer\n`Ok(None)`: neither is a document-version problem, and re-requesting\nwould not change either one.",
          "timestamp": "2026-10-26T19:47:41+01:00",
          "tree_id": "9459de6bcf4fe28fca074496830883632b96162c",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/0b23addf79d9aab573e7ea391a7bb82e4017c282"
        },
        "date": 1793041227626,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.007,
            "range": "± 0.284",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.036,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.111,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.167,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.28,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.359,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.599,
            "range": "± 0.026",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 3.176,
            "range": "± 0.059",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.124,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.048,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.043,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.055,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 6.383,
            "range": "± 0.035",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.182,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.329,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.059,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.039,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.113,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.065,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.052,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.196,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.051,
            "range": "± 0.03",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 5.146,
            "range": "± 0.212",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.036,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.976,
            "range": "± 0.029",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.35,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 8.046,
            "range": "± 0.072",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.796,
            "range": "± 0.022",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.08,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.068,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.271,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.065,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.04,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.14,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.067,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.332,
            "range": "± 0.021",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.438,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/service_id_php",
            "value": 0.317,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/translation_key_php",
            "value": 0.676,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_php",
            "value": 0.354,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/template_name_php",
            "value": 0.336,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_twig",
            "value": 0.209,
            "range": "± 0.006",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "dev@eranmachiels.nl",
            "name": "EranNL",
            "username": "EranNL"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "42d764ba2c1596b336cfd13d5d3fc5ec83bdfc34",
          "message": "Show member return types in JetBrains completion popups\n\nMethod and property completion items carried their type only in\n`detail`, with the declaring class in `label_details.description`.\nJetBrains IDEs show `detail` only when no description is set, so the\ntype was never visible there. Repeat the type in `label_details.detail`\n(`: ?User`) so it renders inline after the label in every client.",
          "timestamp": "2026-10-26T20:23:55+01:00",
          "tree_id": "bb5f2849be3248afce50c1676d2d7161c9666fb1",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/42d764ba2c1596b336cfd13d5d3fc5ec83bdfc34"
        },
        "date": 1793043393858,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 3.163,
            "range": "± 0.067",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.047,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.104,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.138,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.235,
            "range": "± 0.023",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.266,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.27,
            "range": "± 0.074",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.429,
            "range": "± 0.122",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.101,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.055,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.052,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.061,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 3.636,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.214,
            "range": "± 0.043",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.253,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.061,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.056,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.121,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.058,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.055,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.124,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.71,
            "range": "± 0.024",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 3.913,
            "range": "± 0.08",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.727,
            "range": "± 0.037",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.664,
            "range": "± 0.044",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.225,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 5.995,
            "range": "± 0.293",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.655,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.068,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.074,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.294,
            "range": "± 0.024",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.059,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.051,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.108,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.071,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.175,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.263,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/service_id_php",
            "value": 0.225,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/translation_key_php",
            "value": 0.548,
            "range": "± 0.032",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_php",
            "value": 0.236,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/template_name_php",
            "value": 0.218,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_twig",
            "value": 0.181,
            "range": "± 0.008",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "shuvro.nsu.cse@gmail.com",
            "name": "Shuvro Roy",
            "username": "shuvroroy"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "9677d0f6b1810d8eccdcdb0a5dd057d9626b283d",
          "message": "Complete morph aliases and config keys as array keys\n\nRegistered morph aliases are suggested for the keys of\nRelation::morphMap([...]), and config keys for the keys of\nConfig::set([...]) and config([...]). Includes integration tests and\na Laravel demo with runtime assertions.\n\nCo-Authored-By: Anders Jenbo <anders@jenbo.dk>\nCo-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>",
          "timestamp": "2026-10-26T20:45:16+01:00",
          "tree_id": "2902ab89645fd67d3e312c16cb6d24897c98e2a5",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/9677d0f6b1810d8eccdcdb0a5dd057d9626b283d"
        },
        "date": 1793044692268,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 2.953,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.028,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.083,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.128,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.213,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.282,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.245,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.441,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.096,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.038,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.034,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.042,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 4.984,
            "range": "± 0.023",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.121,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.259,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.046,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.031,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.089,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.051,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.04,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.154,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.793,
            "range": "± 0.023",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 3.855,
            "range": "± 0.032",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.79,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.738,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.265,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 6.153,
            "range": "± 0.152",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.623,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.065,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.055,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.218,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.052,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.032,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.101,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.056,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.258,
            "range": "± 0.036",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.343,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/service_id_php",
            "value": 0.245,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/translation_key_php",
            "value": 0.546,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_php",
            "value": 0.244,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/template_name_php",
            "value": 0.264,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_twig",
            "value": 0.16,
            "range": "± 0.009",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "eb268996860444f49a5b4f1a06a9dd7479a65614",
          "message": "Update PR template",
          "timestamp": "2026-10-26T20:49:53+01:00",
          "tree_id": "f127773adbfcba8ef31c967b8c49ba41e90881dd",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/eb268996860444f49a5b4f1a06a9dd7479a65614"
        },
        "date": 1793045497191,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 3.933,
            "range": "± 0.051",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.045,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.127,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.173,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.28,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.363,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.527,
            "range": "± 0.03",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 3.006,
            "range": "± 0.042",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.146,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.056,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.052,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.068,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.491,
            "range": "± 0.237",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.153,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.328,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.08,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.047,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.118,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.084,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.076,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.219,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.037,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 4.862,
            "range": "± 0.081",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.051,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 1.042,
            "range": "± 0.02",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.352,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 7.902,
            "range": "± 0.077",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.841,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.094,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.092,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.359,
            "range": "± 0.03",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.098,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.053,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.151,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.074,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.345,
            "range": "± 0.023",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.447,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/service_id_php",
            "value": 0.309,
            "range": "± 0.026",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/translation_key_php",
            "value": 0.665,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_php",
            "value": 0.314,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/template_name_php",
            "value": 0.291,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_twig",
            "value": 0.212,
            "range": "± 0.008",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "2e7fd7b0ef6d44f5b97e58c1ff42267a45bf238d",
          "message": "Writes to `@readonly` properties",
          "timestamp": "2026-10-27T17:51:34+01:00",
          "tree_id": "d91ccceee15ae9ee8b4978a8c6bc67a567ce720d",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/2e7fd7b0ef6d44f5b97e58c1ff42267a45bf238d"
        },
        "date": 1793120621771,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 2.336,
            "range": "± 0.065",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.02,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.056,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.087,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.15,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.189,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.884,
            "range": "± 0.032",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.77,
            "range": "± 0.058",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.056,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.028,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.024,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.027,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 2.924,
            "range": "± 0.12",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.104,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.178,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.028,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.023,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.067,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.027,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.024,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.111,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.587,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 2.948,
            "range": "± 0.187",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.61,
            "range": "± 0.04",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.528,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.192,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 4.684,
            "range": "± 0.317",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.514,
            "range": "± 0.023",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.033,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.034,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.132,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.035,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.023,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.064,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.036,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.182,
            "range": "± 0.027",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.244,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/service_id_php",
            "value": 0.144,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/translation_key_php",
            "value": 0.336,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_php",
            "value": 0.158,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/template_name_php",
            "value": 0.14,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_twig",
            "value": 0.123,
            "range": "± 0.008",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "aa1fd0de1439df73ca7498b96fd33971918f6a23",
          "message": "Faster analysis of by-reference parameters",
          "timestamp": "2026-10-28T11:28:41+01:00",
          "tree_id": "bf790a159de241014e9c4c6a4df90a0f35e65733",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/aa1fd0de1439df73ca7498b96fd33971918f6a23"
        },
        "date": 1793207958681,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 3.126,
            "range": "± 0.224",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.025,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.082,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.126,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.215,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.287,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 1.282,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 2.496,
            "range": "± 0.026",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.095,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.036,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.03,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.037,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 4.726,
            "range": "± 0.023",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.147,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.256,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.043,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.028,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.086,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.048,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.038,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.153,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.808,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 3.787,
            "range": "± 0.153",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.799,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.765,
            "range": "± 0.022",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.269,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 6.099,
            "range": "± 0.065",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.63,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.06,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.049,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.202,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.047,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.029,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.107,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.052,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.259,
            "range": "± 0.038",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.332,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/service_id_php",
            "value": 0.22,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/translation_key_php",
            "value": 0.499,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_php",
            "value": 0.243,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/template_name_php",
            "value": 0.221,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_twig",
            "value": 0.146,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_php",
            "value": 0.146,
            "range": "± 0.010",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_path_php",
            "value": 0.101,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_template",
            "value": 0.105,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name",
            "value": 0.115,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name_wrapper",
            "value": 0.147,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_parameter_key",
            "value": 0.096,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_argument",
            "value": 0.034,
            "range": "± 0.002",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "pierre@janalis.com",
            "name": "phcorp",
            "username": "phcorp"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "2ada54f2f94415562b83e48d3cc6c2fc3a822ba3",
          "message": "Walk a finally block with the paths that returned early from its try",
          "timestamp": "2026-11-03T03:08:09+01:00",
          "tree_id": "000ab871cd25dcf542e20489f7af5b52425f0a10",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/2ada54f2f94415562b83e48d3cc6c2fc3a822ba3"
        },
        "date": 1793683850726,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 2.38,
            "range": "± 0.636",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.021,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.054,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.083,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.143,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.177,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.809,
            "range": "± 0.051",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.598,
            "range": "± 0.066",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.054,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.027,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.024,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.026,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 2.902,
            "range": "± 0.114",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.103,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.175,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.028,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.023,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.069,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.028,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.025,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.115,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.604,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 3.15,
            "range": "± 0.171",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.618,
            "range": "± 0.06",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.539,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.203,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 4.932,
            "range": "± 0.089",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.482,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.034,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.034,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.135,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.032,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.023,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.067,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.039,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.185,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.236,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/service_id_php",
            "value": 0.157,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/translation_key_php",
            "value": 0.363,
            "range": "± 0.073",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_php",
            "value": 0.208,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/template_name_php",
            "value": 0.143,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_twig",
            "value": 0.156,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_add_action",
            "value": 0.524,
            "range": "± 0.030",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_apply_filters",
            "value": 0.552,
            "range": "± 0.065",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_global_wpdb",
            "value": 0.04,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_get_post",
            "value": 0.048,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_definition",
            "value": 0.069,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_php",
            "value": 0.081,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_path_php",
            "value": 0.049,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_template",
            "value": 0.06,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name",
            "value": 0.061,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name_wrapper",
            "value": 0.082,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_parameter_key",
            "value": 0.05,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_argument",
            "value": 0.026,
            "range": "± 0.001",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "7e4684e7c797b5327782c4a0d11eb08e29f324b8",
          "message": "A `finally` block sees the paths an uncaught exception takes",
          "timestamp": "2026-11-04T03:26:38+01:00",
          "tree_id": "383ec5c940b35bcfac496a39d75b3bb68bbc9f5f",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/7e4684e7c797b5327782c4a0d11eb08e29f324b8"
        },
        "date": 1793771313683,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 2.31,
            "range": "± 0.138",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.021,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.043,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.063,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.109,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.109,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.476,
            "range": "± 0.022",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.003,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.045,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.029,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.025,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.026,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 3.033,
            "range": "± 0.047",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.1,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.192,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.026,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.023,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.072,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.025,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.022,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.115,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.636,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 3.101,
            "range": "± 0.17",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.611,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.547,
            "range": "± 0.02",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.19,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 4.601,
            "range": "± 0.46",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.485,
            "range": "± 0.024",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.033,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.029,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.119,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.029,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.023,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.055,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.039,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.178,
            "range": "± 0.022",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.242,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/service_id_php",
            "value": 0.177,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/translation_key_php",
            "value": 0.413,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_php",
            "value": 0.225,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/template_name_php",
            "value": 0.169,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_twig",
            "value": 0.174,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_add_action",
            "value": 0.539,
            "range": "± 0.021",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_apply_filters",
            "value": 0.545,
            "range": "± 0.026",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_global_wpdb",
            "value": 0.036,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_get_post",
            "value": 0.044,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_definition",
            "value": 0.065,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_php",
            "value": 0.077,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_path_php",
            "value": 0.049,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_template",
            "value": 0.061,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name",
            "value": 0.056,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name_wrapper",
            "value": 0.073,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_parameter_key",
            "value": 0.045,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_argument",
            "value": 0.027,
            "range": "± 0.003",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "dc79f7626c337a4bd8bd8a91932799229de66c98",
          "message": "Hover on an implementation's name or `#[Hook]`",
          "timestamp": "2026-11-05T23:35:44+01:00",
          "tree_id": "a79c5e7a6950b847d3e380369365373da2d4c4f0",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/dc79f7626c337a4bd8bd8a91932799229de66c98"
        },
        "date": 1793923003467,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 5.145,
            "range": "± 0.36",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.035,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.082,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.122,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.202,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.199,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.852,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.676,
            "range": "± 0.083",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.083,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.047,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.039,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.047,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.794,
            "range": "± 0.042",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.183,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.341,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.048,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.038,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.12,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.053,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.046,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.209,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.106,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 5.866,
            "range": "± 0.211",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.069,
            "range": "± 0.023",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 1.066,
            "range": "± 0.045",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.338,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 8.376,
            "range": "± 0.297",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.961,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.07,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/service_id",
            "value": 0.155,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/route_name",
            "value": 0.156,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/entity_type_id",
            "value": 0.218,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_invoke_all",
            "value": 0.13,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_attribute",
            "value": 0.06,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_implementation",
            "value": 0.107,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.055,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.231,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.068,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.041,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.111,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.067,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.244,
            "range": "± 0.046",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.343,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/service_id_php",
            "value": 0.268,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/translation_key_php",
            "value": 0.665,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_php",
            "value": 0.363,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/template_name_php",
            "value": 0.265,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_twig",
            "value": 0.27,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_add_action",
            "value": 0.875,
            "range": "± 0.054",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_apply_filters",
            "value": 0.869,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_global_wpdb",
            "value": 0.071,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_get_post",
            "value": 0.092,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_definition",
            "value": 0.11,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_php",
            "value": 0.149,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_path_php",
            "value": 0.111,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_template",
            "value": 0.112,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name",
            "value": 0.134,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name_wrapper",
            "value": 0.182,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_parameter_key",
            "value": 0.104,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_argument",
            "value": 0.043,
            "range": "± 0.003",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "b6fae15e71d5db648f5e5504e83ae5f1c255041d",
          "message": "DQL variables declared on only some branches",
          "timestamp": "2026-11-06T17:37:26+01:00",
          "tree_id": "2e05805ba9d79206d70670d93ef293b43f0a7c2e",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/b6fae15e71d5db648f5e5504e83ae5f1c255041d"
        },
        "date": 1793987303764,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 3.878,
            "range": "± 0.045",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.036,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.088,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.124,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.196,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.211,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.849,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.629,
            "range": "± 0.02",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.105,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.049,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.04,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.058,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.602,
            "range": "± 0.033",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.14,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.331,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.059,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.037,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.113,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.07,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.057,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.237,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.079,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 4.998,
            "range": "± 0.022",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.094,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 1.058,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.371,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 8.22,
            "range": "± 0.046",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.9,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.086,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/service_id",
            "value": 0.178,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/route_name",
            "value": 0.175,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/entity_type_id",
            "value": 0.244,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_invoke_all",
            "value": 0.155,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_attribute",
            "value": 0.067,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_implementation",
            "value": 0.095,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.067,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.272,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.086,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.039,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.123,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.071,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.341,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.425,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/service_id_php",
            "value": 0.275,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/translation_key_php",
            "value": 0.664,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_php",
            "value": 0.372,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/template_name_php",
            "value": 0.27,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_twig",
            "value": 0.264,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_add_action",
            "value": 0.919,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_apply_filters",
            "value": 0.923,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_global_wpdb",
            "value": 0.078,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_get_post",
            "value": 0.106,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_definition",
            "value": 0.128,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_php",
            "value": 0.196,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_path_php",
            "value": 0.143,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_template",
            "value": 0.148,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name",
            "value": 0.157,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name_wrapper",
            "value": 0.215,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_parameter_key",
            "value": 0.126,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_argument",
            "value": 0.053,
            "range": "± 0.004",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "ea8d0d2519e486d8532b628e4e523e04431276a8",
          "message": "DQL in expression objects and builders from other methods",
          "timestamp": "2026-11-06T19:42:37+01:00",
          "tree_id": "395b4337098c249344407fddb47d12bcc83c87ca",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/ea8d0d2519e486d8532b628e4e523e04431276a8"
        },
        "date": 1793992879846,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 2.987,
            "range": "± 0.104",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.025,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.06,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.088,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.148,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.16,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.689,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.334,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.066,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.034,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.029,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.034,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.017,
            "range": "± 0.098",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.103,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.258,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.034,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.027,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.085,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.039,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.031,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.167,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.846,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 4.164,
            "range": "± 0.03",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.848,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.776,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.272,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 6.279,
            "range": "± 0.053",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.663,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.054,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/service_id",
            "value": 0.15,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/route_name",
            "value": 0.156,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/entity_type_id",
            "value": 0.213,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/permission_name",
            "value": 0.223,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/config_name",
            "value": 0.054,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_invoke_all",
            "value": 0.113,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_attribute",
            "value": 0.046,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_implementation",
            "value": 0.064,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.041,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.161,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.043,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.029,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.092,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.052,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.256,
            "range": "± 0.02",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.335,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/service_id_php",
            "value": 0.225,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/translation_key_php",
            "value": 0.523,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_php",
            "value": 0.293,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/template_name_php",
            "value": 0.198,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_twig",
            "value": 0.203,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_add_action",
            "value": 0.716,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_apply_filters",
            "value": 0.708,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_global_wpdb",
            "value": 0.051,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_get_post",
            "value": 0.074,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_definition",
            "value": 0.096,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_php",
            "value": 0.152,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_path_php",
            "value": 0.104,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_template",
            "value": 0.11,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name",
            "value": 0.107,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name_wrapper",
            "value": 0.144,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_parameter_key",
            "value": 0.086,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_argument",
            "value": 0.036,
            "range": "± 0.001",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "689f87092e27eacef061a6b0dac599f92502e46b",
          "message": "Closures declared to return `float`",
          "timestamp": "2026-11-07T04:38:56+01:00",
          "tree_id": "d6b24be7ada36945e3acedf92a29f4ca9e3cb85c",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/689f87092e27eacef061a6b0dac599f92502e46b"
        },
        "date": 1794028545511,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 3.367,
            "range": "± 0.316",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.022,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.044,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.067,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.115,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.111,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.493,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 0.986,
            "range": "± 0.065",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.046,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.03,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.026,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.027,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 3.254,
            "range": "± 0.179",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.104,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.2,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.027,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.025,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.073,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.027,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.024,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.132,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.708,
            "range": "± 0.027",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 4.049,
            "range": "± 0.231",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.663,
            "range": "± 0.038",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.64,
            "range": "± 0.074",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.212,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 5.85,
            "range": "± 0.407",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.602,
            "range": "± 0.035",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.033,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/service_id",
            "value": 0.138,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/route_name",
            "value": 0.137,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/entity_type_id",
            "value": 0.161,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/permission_name",
            "value": 0.171,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/config_name",
            "value": 0.043,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/render_element",
            "value": 0.127,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_invoke_all",
            "value": 0.066,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_attribute",
            "value": 0.038,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/theme_hook_name",
            "value": 0.037,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/library_name",
            "value": 0.139,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_implementation",
            "value": 0.061,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.032,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.127,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.031,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.025,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.059,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.04,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.185,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.256,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/service_id_php",
            "value": 0.187,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/translation_key_php",
            "value": 0.447,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_php",
            "value": 0.219,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/template_name_php",
            "value": 0.185,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_twig",
            "value": 0.19,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_add_action",
            "value": 0.491,
            "range": "± 0.071",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_apply_filters",
            "value": 0.499,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_global_wpdb",
            "value": 0.038,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_get_post",
            "value": 0.047,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_definition",
            "value": 0.069,
            "range": "± 0.02",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_php",
            "value": 0.089,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_path_php",
            "value": 0.055,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_template",
            "value": 0.063,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/alias_name",
            "value": 0.023,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name",
            "value": 0.068,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name_wrapper",
            "value": 0.086,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_parameter_key",
            "value": 0.055,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_argument",
            "value": 0.028,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_key",
            "value": 0.024,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_argument",
            "value": 0.023,
            "range": "± 0.003",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "11194e66b795512eab4c764a296818e0225eb560",
          "message": "Yii `config-plugin` in `composer.json`",
          "timestamp": "2026-11-08T01:34:19+01:00",
          "tree_id": "09c18f4f4a4bf1e254bf101c85751faac0cd6837",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/11194e66b795512eab4c764a296818e0225eb560"
        },
        "date": 1794100354532,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 3.003,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.025,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.06,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.089,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.149,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.166,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.714,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.385,
            "range": "± 0.024",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.07,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.034,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.031,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.033,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 4.692,
            "range": "± 0.11",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.114,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.255,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.035,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.027,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.086,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.04,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.031,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.174,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.872,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 4.154,
            "range": "± 0.268",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.868,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.807,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.28,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 6.835,
            "range": "± 0.225",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.723,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.054,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/service_id",
            "value": 0.177,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/route_name",
            "value": 0.198,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/entity_type_id",
            "value": 0.265,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/permission_name",
            "value": 0.279,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/config_name",
            "value": 0.053,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/render_element",
            "value": 0.186,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_invoke_all",
            "value": 0.122,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_attribute",
            "value": 0.048,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/theme_hook_name",
            "value": 0.045,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/library_name",
            "value": 0.196,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_implementation",
            "value": 0.064,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.042,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.163,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.051,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.029,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.094,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.054,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/key_by",
            "value": 0.102,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/key_by_callback",
            "value": 0.141,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by",
            "value": 0.11,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by_named",
            "value": 0.112,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by_multilevel",
            "value": 0.122,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/pluck",
            "value": 0.096,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/pluck_named",
            "value": 0.099,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/ordinary_method",
            "value": 0.106,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.262,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.332,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/service_id_php",
            "value": 0.252,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/translation_key_php",
            "value": 0.531,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_php",
            "value": 0.343,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/template_name_php",
            "value": 0.262,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_twig",
            "value": 0.242,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "tempest/member_completion",
            "value": 0.089,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "tempest/component_completion",
            "value": 0.094,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "tempest/attribute_completion",
            "value": 0.06,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "tempest/view_path_completion",
            "value": 0.252,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "tempest/component_definition",
            "value": 0.054,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "tempest/edit_10_loops",
            "value": 0.041,
            "range": "± 0.000",
            "unit": "ms"
          },
          {
            "name": "tempest/edit_100_loops",
            "value": 0.29,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "tempest/caller_edit_context",
            "value": 0.458,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_add_action",
            "value": 0.663,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_apply_filters",
            "value": 0.663,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_global_wpdb",
            "value": 0.051,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_get_post",
            "value": 0.075,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_definition",
            "value": 0.096,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_php",
            "value": 0.158,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_path_php",
            "value": 0.112,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_template",
            "value": 0.112,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/alias_name",
            "value": 0.026,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name",
            "value": 0.129,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name_wrapper",
            "value": 0.167,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_parameter_key",
            "value": 0.108,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_argument",
            "value": 0.035,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_key",
            "value": 0.029,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_argument",
            "value": 0.028,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/params_key",
            "value": 0.035,
            "range": "± 0.003",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "2af63ecce2533b5454d98f3118835bd9af6d17f9",
          "message": "Faster startup on Symfony and Drupal projects",
          "timestamp": "2026-11-08T05:21:02+01:00",
          "tree_id": "2cf944146bac8d3b2c5235090b859bd0f02829c8",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/2af63ecce2533b5454d98f3118835bd9af6d17f9"
        },
        "date": 1794114659754,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 3.845,
            "range": "± 0.111",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.039,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.09,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.12,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.192,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.203,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.818,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.59,
            "range": "± 0.027",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.104,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.051,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.042,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.056,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.575,
            "range": "± 0.024",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.14,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.33,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.058,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.038,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.117,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.07,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.057,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.247,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.127,
            "range": "± 0.022",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 5.092,
            "range": "± 0.022",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.142,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 1.106,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.375,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 8.757,
            "range": "± 0.036",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.991,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.09,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/service_id",
            "value": 0.343,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/route_name",
            "value": 0.348,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/entity_type_id",
            "value": 0.424,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/permission_name",
            "value": 0.443,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/config_name",
            "value": 0.083,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/render_element",
            "value": 0.315,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/plugin_id",
            "value": 0.201,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_invoke_all",
            "value": 0.176,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_attribute",
            "value": 0.079,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/theme_hook_name",
            "value": 0.069,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/library_name",
            "value": 0.343,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_implementation",
            "value": 0.093,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.071,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.279,
            "range": "± 0.023",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.065,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.046,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.125,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.074,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/key_by",
            "value": 0.146,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/key_by_callback",
            "value": 0.191,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by",
            "value": 0.157,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by_named",
            "value": 0.16,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by_multilevel",
            "value": 0.176,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/pluck",
            "value": 0.141,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/pluck_named",
            "value": 0.143,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/ordinary_method",
            "value": 0.151,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.352,
            "range": "± 0.024",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.435,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/service_id_php",
            "value": 0.313,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/translation_key_php",
            "value": 0.742,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_php",
            "value": 0.424,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/template_name_php",
            "value": 0.31,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_twig",
            "value": 0.322,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "tempest/member_completion",
            "value": 0.132,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "tempest/component_completion",
            "value": 0.119,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "tempest/attribute_completion",
            "value": 0.079,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "tempest/view_path_completion",
            "value": 0.308,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "tempest/component_definition",
            "value": 0.071,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "tempest/edit_10_loops",
            "value": 0.069,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "tempest/edit_100_loops",
            "value": 0.4,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "tempest/caller_edit_context",
            "value": 0.615,
            "range": "± 0.03",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_add_action",
            "value": 0.932,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_apply_filters",
            "value": 0.909,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_global_wpdb",
            "value": 0.078,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_get_post",
            "value": 0.108,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_definition",
            "value": 0.127,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_php",
            "value": 0.206,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_path_php",
            "value": 0.153,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_template",
            "value": 0.152,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/alias_name",
            "value": 0.041,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "yii_completion/asset_file",
            "value": 0.069,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name",
            "value": 0.178,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name_wrapper",
            "value": 0.241,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_parameter_key",
            "value": 0.156,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_argument",
            "value": 0.059,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_key",
            "value": 0.057,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_argument",
            "value": 0.06,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/params_key",
            "value": 0.068,
            "range": "± 0.004",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "3d41c4f055ef95c848ff4805caebc1437ccf370e",
          "message": "Yii aliases",
          "timestamp": "2026-11-08T06:45:19+01:00",
          "tree_id": "9935937966b461067d040104efdcbe6e3b2f8b69",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/3d41c4f055ef95c848ff4805caebc1437ccf370e"
        },
        "date": 1794119124958,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 3.894,
            "range": "± 0.099",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.035,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.074,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.111,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.19,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.177,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.696,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.37,
            "range": "± 0.055",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.074,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.046,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.04,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.046,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.204,
            "range": "± 0.123",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.177,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.318,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.047,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.041,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.116,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.049,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.041,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.173,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.951,
            "range": "± 0.025",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 4.922,
            "range": "± 0.108",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.077,
            "range": "± 0.039",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.983,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.294,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 7.869,
            "range": "± 0.231",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.912,
            "range": "± 0.03",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.059,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/service_id",
            "value": 0.276,
            "range": "± 0.023",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/route_name",
            "value": 0.277,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/entity_type_id",
            "value": 0.337,
            "range": "± 0.028",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/permission_name",
            "value": 0.337,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/config_name",
            "value": 0.082,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/render_element",
            "value": 0.301,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/plugin_id",
            "value": 0.149,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_invoke_all",
            "value": 0.134,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_attribute",
            "value": 0.074,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/theme_hook_name",
            "value": 0.063,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/library_name",
            "value": 0.279,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_implementation",
            "value": 0.102,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.053,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.216,
            "range": "± 0.021",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.052,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.04,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.097,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.062,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/key_by",
            "value": 0.088,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/key_by_callback",
            "value": 0.109,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by",
            "value": 0.097,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by_named",
            "value": 0.1,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by_multilevel",
            "value": 0.11,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/pluck",
            "value": 0.083,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/pluck_named",
            "value": 0.087,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/ordinary_method",
            "value": 0.089,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.203,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.296,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/service_id_php",
            "value": 0.225,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/translation_key_php",
            "value": 0.609,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_php",
            "value": 0.305,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/template_name_php",
            "value": 0.21,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_twig",
            "value": 0.249,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "tempest/member_completion",
            "value": 0.08,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "tempest/component_completion",
            "value": 0.112,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "tempest/attribute_completion",
            "value": 0.072,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "tempest/view_path_completion",
            "value": 0.273,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "tempest/component_definition",
            "value": 0.065,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "tempest/edit_10_loops",
            "value": 0.046,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "tempest/edit_100_loops",
            "value": 0.335,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "tempest/caller_edit_context",
            "value": 0.447,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_add_action",
            "value": 0.815,
            "range": "± 0.025",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_apply_filters",
            "value": 0.806,
            "range": "± 0.043",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_global_wpdb",
            "value": 0.062,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_get_post",
            "value": 0.08,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_definition",
            "value": 0.102,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_php",
            "value": 0.112,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_path_php",
            "value": 0.082,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_template",
            "value": 0.079,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/alias_name",
            "value": 0.035,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/asset_file",
            "value": 0.049,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name",
            "value": 0.109,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name_wrapper",
            "value": 0.143,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_parameter_key",
            "value": 0.093,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_argument",
            "value": 0.046,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_key",
            "value": 0.045,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_argument",
            "value": 0.045,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/params_key",
            "value": 0.048,
            "range": "± 0.004",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "shuvro.nsu.cse@gmail.com",
            "name": "Shuvro Roy",
            "username": "shuvroroy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "ac10704f19152c7ecac58cac7b0091607f44f1b9",
          "message": "feat(tempest): resolve model property names",
          "timestamp": "2026-11-08T18:41:35+01:00",
          "tree_id": "2a1d49975da598c8f93263397aa8c488033db3b4",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/ac10704f19152c7ecac58cac7b0091607f44f1b9"
        },
        "date": 1794162715512,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 3.744,
            "range": "± 0.062",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.035,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.076,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.11,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.184,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.175,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.707,
            "range": "± 0.03",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.387,
            "range": "± 0.023",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.077,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.046,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.041,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.043,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.389,
            "range": "± 0.061",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.17,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.303,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.045,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.04,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.114,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.046,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.04,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.163,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.901,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 4.759,
            "range": "± 0.033",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.918,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.824,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.281,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 7.537,
            "range": "± 0.257",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.89,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.059,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/service_id",
            "value": 0.256,
            "range": "± 0.021",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/route_name",
            "value": 0.245,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/entity_type_id",
            "value": 0.306,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/permission_name",
            "value": 0.341,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/config_name",
            "value": 0.073,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/render_element",
            "value": 0.236,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/plugin_id",
            "value": 0.122,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_invoke_all",
            "value": 0.113,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_attribute",
            "value": 0.066,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/theme_hook_name",
            "value": 0.063,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/library_name",
            "value": 0.243,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_implementation",
            "value": 0.103,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.053,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.212,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.06,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.042,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.121,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.083,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/key_by",
            "value": 0.085,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/key_by_callback",
            "value": 0.114,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by",
            "value": 0.096,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by_named",
            "value": 0.099,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by_multilevel",
            "value": 0.109,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/pluck",
            "value": 0.084,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/pluck_named",
            "value": 0.084,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/ordinary_method",
            "value": 0.087,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.198,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.28,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/service_id_php",
            "value": 0.213,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/translation_key_php",
            "value": 0.62,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_php",
            "value": 0.301,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/template_name_php",
            "value": 0.21,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_twig",
            "value": 0.235,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "tempest/member_completion",
            "value": 0.078,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "tempest/component_completion",
            "value": 0.11,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "tempest/attribute_completion",
            "value": 0.07,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "tempest/view_path_completion",
            "value": 0.269,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "tempest/component_definition",
            "value": 0.06,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "tempest/edit_10_loops",
            "value": 0.047,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "tempest/edit_100_loops",
            "value": 0.343,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "tempest/caller_edit_context",
            "value": 0.482,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_add_action",
            "value": 0.876,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_apply_filters",
            "value": 0.872,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_global_wpdb",
            "value": 0.059,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_get_post",
            "value": 0.077,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_definition",
            "value": 0.1,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_php",
            "value": 0.108,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_path_php",
            "value": 0.088,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_template",
            "value": 0.081,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_parameter",
            "value": 0.102,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/alias_name",
            "value": 0.038,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "yii_completion/asset_file",
            "value": 0.051,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name",
            "value": 0.11,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name_wrapper",
            "value": 0.143,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_parameter_key",
            "value": 0.092,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_argument",
            "value": 0.045,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_key",
            "value": 0.044,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_argument",
            "value": 0.044,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/params_key",
            "value": 0.05,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/message_id",
            "value": 0.127,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_attribute",
            "value": 0.083,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_column",
            "value": 0.09,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/query_table",
            "value": 0.084,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/query_column",
            "value": 0.084,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_relation",
            "value": 0.071,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_relation_path",
            "value": 0.071,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/form_field",
            "value": 0.247,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/hydration_map_key",
            "value": 0.241,
            "range": "± 0.005",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "9d1b18330282ccae6940351d9388f988b176be6a",
          "message": "Update roadmap",
          "timestamp": "2026-11-09T00:49:14+01:00",
          "tree_id": "fba8a38162f78c5fc449d92442c59f271cd94432",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/9d1b18330282ccae6940351d9388f988b176be6a"
        },
        "date": 1794192719157,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 3.02,
            "range": "± 0.024",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.026,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.063,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.099,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.162,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.178,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.773,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.502,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.073,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.036,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.032,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.036,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 5.178,
            "range": "± 0.036",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.137,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.279,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.037,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.028,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.09,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.04,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.033,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.173,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.855,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 4.067,
            "range": "± 0.031",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.867,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.806,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.283,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 6.689,
            "range": "± 0.074",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.728,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.062,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/service_id",
            "value": 0.173,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/route_name",
            "value": 0.201,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/entity_type_id",
            "value": 0.263,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/permission_name",
            "value": 0.274,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/config_name",
            "value": 0.059,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/render_element",
            "value": 0.2,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/plugin_id",
            "value": 0.154,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_invoke_all",
            "value": 0.132,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_attribute",
            "value": 0.055,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/theme_hook_name",
            "value": 0.051,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/library_name",
            "value": 0.214,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_implementation",
            "value": 0.065,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.045,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.172,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.046,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.032,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.095,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.056,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/key_by",
            "value": 0.106,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/key_by_callback",
            "value": 0.147,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by",
            "value": 0.117,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by_named",
            "value": 0.118,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by_multilevel",
            "value": 0.129,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/pluck",
            "value": 0.106,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/pluck_named",
            "value": 0.106,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/ordinary_method",
            "value": 0.11,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.248,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.334,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/service_id_php",
            "value": 0.245,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/translation_key_php",
            "value": 0.556,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_php",
            "value": 0.317,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/template_name_php",
            "value": 0.282,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_twig",
            "value": 0.208,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "tempest/member_completion",
            "value": 0.097,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "tempest/component_completion",
            "value": 0.108,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "tempest/attribute_completion",
            "value": 0.061,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "tempest/view_path_completion",
            "value": 0.257,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "tempest/component_definition",
            "value": 0.053,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "tempest/edit_10_loops",
            "value": 0.044,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "tempest/edit_100_loops",
            "value": 0.312,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "tempest/caller_edit_context",
            "value": 0.537,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_add_action",
            "value": 0.747,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_apply_filters",
            "value": 0.748,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_global_wpdb",
            "value": 0.049,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_get_post",
            "value": 0.074,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_definition",
            "value": 0.094,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_php",
            "value": 0.165,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_path_php",
            "value": 0.118,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_template",
            "value": 0.114,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_parameter",
            "value": 0.142,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "yii_completion/alias_name",
            "value": 0.029,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/asset_file",
            "value": 0.049,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name",
            "value": 0.138,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name_wrapper",
            "value": 0.18,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_parameter_key",
            "value": 0.122,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_argument",
            "value": 0.038,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_key",
            "value": 0.036,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_argument",
            "value": 0.035,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/params_key",
            "value": 0.04,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/message_id",
            "value": 0.156,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_attribute",
            "value": 0.106,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_column",
            "value": 0.116,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/query_table",
            "value": 0.086,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/query_column",
            "value": 0.087,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_relation",
            "value": 0.075,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_relation_path",
            "value": 0.076,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/form_field",
            "value": 0.284,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/hydration_map_key",
            "value": 0.272,
            "range": "± 0.006",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "4638858+giuseppe-esposito-87@users.noreply.github.com",
            "name": "Giuseppe Esposito",
            "username": "giuseppe-esposito-87"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "d49e1dd479e6389ec222e5a9d2d481f4fee3f0cc",
          "message": "Service and plugin lookups in files open at startup",
          "timestamp": "2026-11-12T21:12:48+01:00",
          "tree_id": "92046ddd4cace05696c5e5665a68cee07eb2c0f2",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/d49e1dd479e6389ec222e5a9d2d481f4fee3f0cc"
        },
        "date": 1794560398715,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 2.262,
            "range": "± 0.127",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.021,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.044,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.065,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.115,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.11,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.497,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 0.973,
            "range": "± 0.034",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.046,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.029,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.027,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.026,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 3.144,
            "range": "± 0.069",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.101,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.194,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.027,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.025,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.069,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.026,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.024,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.123,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.662,
            "range": "± 0.025",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 3.356,
            "range": "± 0.112",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.664,
            "range": "± 0.104",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.614,
            "range": "± 0.041",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.2,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 5.343,
            "range": "± 0.34",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.56,
            "range": "± 0.043",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.033,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/service_id",
            "value": 0.162,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/route_name",
            "value": 0.168,
            "range": "± 0.037",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/entity_type_id",
            "value": 0.191,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/permission_name",
            "value": 0.195,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/config_name",
            "value": 0.05,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/render_element",
            "value": 0.16,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/plugin_id",
            "value": 0.089,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_invoke_all",
            "value": 0.078,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_attribute",
            "value": 0.044,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/theme_hook_name",
            "value": 0.043,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/library_name",
            "value": 0.161,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/callback_function",
            "value": 0.109,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/callback_method",
            "value": 0.042,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/event_name",
            "value": 0.232,
            "range": "± 0.010",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_implementation",
            "value": 0.058,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.031,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.129,
            "range": "± 0.021",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.035,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.026,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.064,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.042,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/key_by",
            "value": 0.05,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/key_by_callback",
            "value": 0.069,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by",
            "value": 0.055,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by_named",
            "value": 0.056,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by_multilevel",
            "value": 0.064,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/pluck",
            "value": 0.049,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/pluck_named",
            "value": 0.051,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/ordinary_method",
            "value": 0.052,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.196,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.258,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/service_id_php",
            "value": 0.157,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/translation_key_php",
            "value": 0.35,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_php",
            "value": 0.208,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/template_name_php",
            "value": 0.153,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_twig",
            "value": 0.167,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "tempest/member_completion",
            "value": 0.052,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "tempest/component_completion",
            "value": 0.092,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "tempest/attribute_completion",
            "value": 0.048,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "tempest/view_path_completion",
            "value": 0.178,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "tempest/component_definition",
            "value": 0.043,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "tempest/edit_10_loops",
            "value": 0.032,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "tempest/edit_100_loops",
            "value": 0.234,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "tempest/caller_edit_context",
            "value": 0.393,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_add_action",
            "value": 0.541,
            "range": "± 0.031",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_apply_filters",
            "value": 0.557,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_global_wpdb",
            "value": 0.038,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_get_post",
            "value": 0.048,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_definition",
            "value": 0.071,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_php",
            "value": 0.092,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_path_php",
            "value": 0.061,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_template",
            "value": 0.066,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_parameter",
            "value": 0.076,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "yii_completion/alias_name",
            "value": 0.025,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/asset_file",
            "value": 0.036,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name",
            "value": 0.069,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name_wrapper",
            "value": 0.089,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_parameter_key",
            "value": 0.061,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_argument",
            "value": 0.03,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_key",
            "value": 0.029,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_argument",
            "value": 0.027,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "yii_completion/params_key",
            "value": 0.032,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "yii_completion/message_id",
            "value": 0.09,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_attribute",
            "value": 0.056,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_column",
            "value": 0.064,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/query_table",
            "value": 0.053,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "yii_completion/query_column",
            "value": 0.051,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_relation",
            "value": 0.043,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_relation_path",
            "value": 0.044,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "yii_completion/form_field",
            "value": 0.16,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/hydration_map_key",
            "value": 0.158,
            "range": "± 0.004",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "shuvro.nsu.cse@gmail.com",
            "name": "Shuvro Roy",
            "username": "shuvroroy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "72ed66588ee7cc7893e270cec78677dcf4e961dc",
          "message": "Resolve Laravel connection names through typed receivers",
          "timestamp": "2026-11-23T15:30:24+01:00",
          "tree_id": "558ab9fc08af225e4b9b5d1f9a5e96d5d55f37ac",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/72ed66588ee7cc7893e270cec78677dcf4e961dc"
        },
        "date": 1795446756126,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 4.002,
            "range": "± 0.057",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.044,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.099,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.136,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.205,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.241,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.943,
            "range": "± 0.047",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.811,
            "range": "± 0.024",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.118,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.056,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.046,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.064,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 6.163,
            "range": "± 0.059",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.156,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.37,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.065,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.045,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.118,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.075,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.063,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.251,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.165,
            "range": "± 0.049",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 5.176,
            "range": "± 0.093",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.145,
            "range": "± 0.028",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 1.161,
            "range": "± 0.026",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.396,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 8.772,
            "range": "± 0.065",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.984,
            "range": "± 0.023",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.095,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/service_id",
            "value": 0.284,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/route_name",
            "value": 0.292,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/entity_type_id",
            "value": 0.397,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/permission_name",
            "value": 0.407,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/config_name",
            "value": 0.097,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/render_element",
            "value": 0.252,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/plugin_id",
            "value": 0.223,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_invoke_all",
            "value": 0.195,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_attribute",
            "value": 0.098,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/theme_hook_name",
            "value": 0.08,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/library_name",
            "value": 0.253,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/callback_function",
            "value": 0.191,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/callback_method",
            "value": 0.088,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/event_name",
            "value": 0.482,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/field_name",
            "value": 0.402,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_implementation",
            "value": 0.092,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.077,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.302,
            "range": "± 0.026",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.089,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.05,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.149,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.077,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/key_by",
            "value": 0.156,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/key_by_callback",
            "value": 0.204,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by",
            "value": 0.166,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by_named",
            "value": 0.168,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by_multilevel",
            "value": 0.182,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/pluck",
            "value": 0.152,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/pluck_named",
            "value": 0.151,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/ordinary_method",
            "value": 0.153,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.356,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.451,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/service_id_php",
            "value": 0.294,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/translation_key_php",
            "value": 0.695,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_php",
            "value": 0.391,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/template_name_php",
            "value": 0.288,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_twig",
            "value": 0.281,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "tempest/member_completion",
            "value": 0.15,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "tempest/component_completion",
            "value": 0.155,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "tempest/attribute_completion",
            "value": 0.093,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "tempest/view_path_completion",
            "value": 0.339,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "tempest/component_definition",
            "value": 0.078,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "tempest/edit_10_loops",
            "value": 0.074,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "tempest/edit_100_loops",
            "value": 0.421,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "tempest/caller_edit_context",
            "value": 0.752,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_add_action",
            "value": 0.913,
            "range": "± 0.061",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_apply_filters",
            "value": 0.926,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_global_wpdb",
            "value": 0.082,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_get_post",
            "value": 0.12,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_definition",
            "value": 0.133,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_php",
            "value": 0.216,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_path_php",
            "value": 0.166,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_template",
            "value": 0.164,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_parameter",
            "value": 0.195,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/alias_name",
            "value": 0.049,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/asset_file",
            "value": 0.086,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name",
            "value": 0.186,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name_wrapper",
            "value": 0.247,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_parameter_key",
            "value": 0.17,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_argument",
            "value": 0.066,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_key",
            "value": 0.063,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_argument",
            "value": 0.062,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/params_key",
            "value": 0.073,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/message_id",
            "value": 0.205,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_attribute",
            "value": 0.159,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_column",
            "value": 0.17,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "yii_completion/query_table",
            "value": 0.138,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/query_column",
            "value": 0.136,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_relation",
            "value": 0.117,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_relation_path",
            "value": 0.126,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/form_field",
            "value": 0.343,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "yii_completion/hydration_map_key",
            "value": 0.321,
            "range": "± 0.006",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "shuvro.nsu.cse@gmail.com",
            "name": "Shuvro Roy",
            "username": "shuvroroy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "a337373b3a5e60b8e861c07cd7b737a57efe2d88",
          "message": "ci: reuse test and benchmark builds across runners",
          "timestamp": "2026-11-23T16:05:24+01:00",
          "tree_id": "49600e39dbd8252cf24a09541105bf6a4d5ba554",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/a337373b3a5e60b8e861c07cd7b737a57efe2d88"
        },
        "date": 1795447169336,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 3.44,
            "range": "± 0.122",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.041,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 6.15,
            "range": "± 0.17",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.813,
            "range": "± 0.042",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.235,
            "range": "± 0.026",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.776,
            "range": "± 0.027",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.065,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.077,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.134,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.212,
            "range": "± 0.029",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.104,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.376,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.04,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.021,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.058,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.148,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 9.339,
            "range": "± 0.114",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.78,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.389,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.85,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.063,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.033,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.144,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.184,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 4.474,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.824,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.127,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.045,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.079,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/callback_function",
            "value": 0.176,
            "range": "± 0.02",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/callback_method",
            "value": 0.088,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/config_name",
            "value": 0.085,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/entity_type_id",
            "value": 0.397,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/event_name",
            "value": 0.365,
            "range": "± 0.038",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/field_name",
            "value": 0.412,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_implementation",
            "value": 0.114,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_attribute",
            "value": 0.059,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_invoke_all",
            "value": 0.12,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/library_name",
            "value": 0.303,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/permission_name",
            "value": 0.42,
            "range": "± 0.025",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/plugin_id",
            "value": 0.212,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/render_element",
            "value": 0.213,
            "range": "± 0.02",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/route_name",
            "value": 0.307,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/service_id",
            "value": 0.225,
            "range": "± 0.02",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/theme_hook_name",
            "value": 0.082,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by",
            "value": 0.093,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by_multilevel",
            "value": 0.189,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by_named",
            "value": 0.109,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/key_by",
            "value": 0.081,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/key_by_callback",
            "value": 0.089,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/ordinary_method",
            "value": 0.158,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/pluck",
            "value": 0.149,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/pluck_named",
            "value": 0.13,
            "range": "± 0.023",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.186,
            "range": "± 0.056",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.08,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.037,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.081,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.058,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.162,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.324,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.196,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_php",
            "value": 0.306,
            "range": "± 0.02",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_twig",
            "value": 0.299,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/service_id_php",
            "value": 0.296,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/template_name_php",
            "value": 0.3,
            "range": "± 0.021",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/translation_key_php",
            "value": 0.583,
            "range": "± 0.045",
            "unit": "ms"
          },
          {
            "name": "tempest/attribute_completion",
            "value": 0.088,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "tempest/caller_edit_context",
            "value": 0.531,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "tempest/component_completion",
            "value": 0.14,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "tempest/component_definition",
            "value": 0.055,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "tempest/edit_100_loops",
            "value": 0.429,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "tempest/edit_10_loops",
            "value": 0.055,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "tempest/member_completion",
            "value": 0.073,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "tempest/view_path_completion",
            "value": 0.29,
            "range": "± 0.049",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_definition",
            "value": 0.135,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_add_action",
            "value": 0.84,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_apply_filters",
            "value": 0.918,
            "range": "± 0.064",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_get_post",
            "value": 0.067,
            "range": "± 0.021",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_global_wpdb",
            "value": 0.085,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/alias_name",
            "value": 0.031,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "yii_completion/asset_file",
            "value": 0.082,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_argument",
            "value": 0.04,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_key",
            "value": 0.066,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/form_field",
            "value": 0.298,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "yii_completion/hydration_map_key",
            "value": 0.255,
            "range": "± 0.026",
            "unit": "ms"
          },
          {
            "name": "yii_completion/message_id",
            "value": 0.124,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "yii_completion/params_key",
            "value": 0.074,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/query_column",
            "value": 0.134,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/query_table",
            "value": 0.119,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_attribute",
            "value": 0.082,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_column",
            "value": 0.174,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_relation",
            "value": 0.071,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_relation_path",
            "value": 0.121,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_argument",
            "value": 0.046,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name",
            "value": 0.189,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name_wrapper",
            "value": 0.165,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_parameter_key",
            "value": 0.091,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_php",
            "value": 0.105,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_template",
            "value": 0.164,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_parameter",
            "value": 0.195,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_path_php",
            "value": 0.14,
            "range": "± 0.013",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "462687+tim-bezhashvyly@users.noreply.github.com",
            "name": "Temo Bezhashvyly",
            "username": "tim-bezhashvyly"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "952c0eb12441f679584a812129ebcf3d66318aea",
          "message": "Fold blocks of `use` imports",
          "timestamp": "2026-11-24T14:01:39+01:00",
          "tree_id": "f886b77352ef56a177534265c9203da9e4b658c1",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/952c0eb12441f679584a812129ebcf3d66318aea"
        },
        "date": 1795526867851,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 3.563,
            "range": "± 0.115",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.039,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 4.393,
            "range": "± 0.048",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.573,
            "range": "± 0.038",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.19,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.832,
            "range": "± 0.037",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.036,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.081,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.101,
            "range": "± 0.024",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.222,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.078,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.295,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.042,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.027,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.029,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.212,
            "range": "± 0.054",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 7.209,
            "range": "± 0.181",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.913,
            "range": "± 0.043",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.266,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.851,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.039,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.056,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.846,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.151,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 4.387,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.839,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.131,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.037,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.048,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/callback_function",
            "value": 0.177,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/callback_method",
            "value": 0.069,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/config_name",
            "value": 0.084,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/entity_type_id",
            "value": 0.29,
            "range": "± 0.029",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/event_name",
            "value": 0.481,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/field_name",
            "value": 0.29,
            "range": "± 0.034",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_implementation",
            "value": 0.094,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_attribute",
            "value": 0.075,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_invoke_all",
            "value": 0.115,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/library_name",
            "value": 0.243,
            "range": "± 0.03",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/permission_name",
            "value": 0.326,
            "range": "± 0.028",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/plugin_id",
            "value": 0.124,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/render_element",
            "value": 0.217,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/route_name",
            "value": 0.238,
            "range": "± 0.033",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/service_id",
            "value": 0.229,
            "range": "± 0.021",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/theme_hook_name",
            "value": 0.073,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by",
            "value": 0.136,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by_multilevel",
            "value": 0.099,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by_named",
            "value": 0.082,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/key_by",
            "value": 0.073,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/key_by_callback",
            "value": 0.1,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/ordinary_method",
            "value": 0.068,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/pluck",
            "value": 0.071,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/pluck_named",
            "value": 0.071,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.235,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.056,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.039,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.063,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.072,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.108,
            "range": "± 0.031",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.261,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.188,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_php",
            "value": 0.328,
            "range": "± 0.031",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_twig",
            "value": 0.234,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/service_id_php",
            "value": 0.25,
            "range": "± 0.026",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/template_name_php",
            "value": 0.229,
            "range": "± 0.024",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/translation_key_php",
            "value": 0.724,
            "range": "± 0.025",
            "unit": "ms"
          },
          {
            "name": "tempest/attribute_completion",
            "value": 0.054,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "tempest/caller_edit_context",
            "value": 0.518,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "tempest/component_completion",
            "value": 0.168,
            "range": "± 0.027",
            "unit": "ms"
          },
          {
            "name": "tempest/component_definition",
            "value": 0.068,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "tempest/edit_100_loops",
            "value": 0.321,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "tempest/edit_10_loops",
            "value": 0.044,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "tempest/member_completion",
            "value": 0.084,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "tempest/view_path_completion",
            "value": 0.297,
            "range": "± 0.053",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_definition",
            "value": 0.095,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_add_action",
            "value": 0.742,
            "range": "± 0.034",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_apply_filters",
            "value": 0.76,
            "range": "± 0.041",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_get_post",
            "value": 0.088,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_global_wpdb",
            "value": 0.072,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "yii_completion/alias_name",
            "value": 0.028,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "yii_completion/asset_file",
            "value": 0.042,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_argument",
            "value": 0.05,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_key",
            "value": 0.023,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "yii_completion/form_field",
            "value": 0.269,
            "range": "± 0.021",
            "unit": "ms"
          },
          {
            "name": "yii_completion/hydration_map_key",
            "value": 0.257,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "yii_completion/message_id",
            "value": 0.136,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "yii_completion/params_key",
            "value": 0.047,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "yii_completion/query_column",
            "value": 0.081,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "yii_completion/query_table",
            "value": 0.074,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_attribute",
            "value": 0.09,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_column",
            "value": 0.094,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_relation",
            "value": 0.066,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_relation_path",
            "value": 0.054,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_argument",
            "value": 0.059,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name",
            "value": 0.105,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name_wrapper",
            "value": 0.13,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_parameter_key",
            "value": 0.09,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_php",
            "value": 0.085,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_template",
            "value": 0.059,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_parameter",
            "value": 0.1,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_path_php",
            "value": 0.075,
            "range": "± 0.013",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "3d1fbc9e46702d5fa586ca89df2fa1e514b2023f",
          "message": "Bump version to 1.1.0",
          "timestamp": "2026-11-24T17:28:37+01:00",
          "tree_id": "c1d2005c29ead81d41f891a2e5cc62024f77bd6b",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/3d1fbc9e46702d5fa586ca89df2fa1e514b2023f"
        },
        "date": 1795539381063,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 3.474,
            "range": "± 0.074",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.049,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 4.496,
            "range": "± 0.11",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.622,
            "range": "± 0.251",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.193,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.996,
            "range": "± 0.05",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.042,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.077,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.137,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.186,
            "range": "± 0.036",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.104,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.316,
            "range": "± 0.028",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.045,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.044,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.046,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.183,
            "range": "± 0.069",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 7.181,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 1.171,
            "range": "± 0.038",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.273,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.854,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.063,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.038,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.163,
            "range": "± 0.049",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.149,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 4.463,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.192,
            "range": "± 0.038",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.125,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.041,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.054,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/callback_function",
            "value": 0.197,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/callback_method",
            "value": 0.07,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/config_name",
            "value": 0.082,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/entity_type_id",
            "value": 0.427,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/event_name",
            "value": 0.369,
            "range": "± 0.031",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/field_name",
            "value": 0.427,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_implementation",
            "value": 0.091,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_attribute",
            "value": 0.067,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_invoke_all",
            "value": 0.201,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/library_name",
            "value": 0.275,
            "range": "± 0.032",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/permission_name",
            "value": 0.35,
            "range": "± 0.031",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/plugin_id",
            "value": 0.131,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/render_element",
            "value": 0.303,
            "range": "± 0.029",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/route_name",
            "value": 0.247,
            "range": "± 0.025",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/service_id",
            "value": 0.257,
            "range": "± 0.028",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/theme_hook_name",
            "value": 0.084,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by",
            "value": 0.068,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by_multilevel",
            "value": 0.186,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by_named",
            "value": 0.091,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/key_by",
            "value": 0.072,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/key_by_callback",
            "value": 0.201,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/ordinary_method",
            "value": 0.082,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/pluck",
            "value": 0.074,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/pluck_named",
            "value": 0.078,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.309,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.054,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.043,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.082,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.064,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.16,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.271,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.187,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_php",
            "value": 0.398,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_twig",
            "value": 0.26,
            "range": "± 0.027",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/service_id_php",
            "value": 0.224,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/template_name_php",
            "value": 0.211,
            "range": "± 0.024",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/translation_key_php",
            "value": 0.705,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "tempest/attribute_completion",
            "value": 0.074,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "tempest/caller_edit_context",
            "value": 0.537,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "tempest/component_completion",
            "value": 0.151,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "tempest/component_definition",
            "value": 0.059,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "tempest/edit_100_loops",
            "value": 0.43,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "tempest/edit_10_loops",
            "value": 0.044,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "tempest/member_completion",
            "value": 0.081,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "tempest/view_path_completion",
            "value": 0.345,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_definition",
            "value": 0.084,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_add_action",
            "value": 0.744,
            "range": "± 0.049",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_apply_filters",
            "value": 0.739,
            "range": "± 0.041",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_get_post",
            "value": 0.113,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_global_wpdb",
            "value": 0.064,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "yii_completion/alias_name",
            "value": 0.029,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "yii_completion/asset_file",
            "value": 0.082,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_argument",
            "value": 0.046,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_key",
            "value": 0.065,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/form_field",
            "value": 0.241,
            "range": "± 0.029",
            "unit": "ms"
          },
          {
            "name": "yii_completion/hydration_map_key",
            "value": 0.243,
            "range": "± 0.02",
            "unit": "ms"
          },
          {
            "name": "yii_completion/message_id",
            "value": 0.211,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/params_key",
            "value": 0.036,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "yii_completion/query_column",
            "value": 0.085,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "yii_completion/query_table",
            "value": 0.068,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_attribute",
            "value": 0.16,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_column",
            "value": 0.098,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_relation",
            "value": 0.069,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_relation_path",
            "value": 0.122,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_argument",
            "value": 0.048,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name",
            "value": 0.199,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name_wrapper",
            "value": 0.121,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_parameter_key",
            "value": 0.086,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_php",
            "value": 0.219,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_template",
            "value": 0.066,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_parameter",
            "value": 0.097,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_path_php",
            "value": 0.061,
            "range": "± 0.011",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "bb02c40fad2fc7f2fb8317d1b64b79c3859e191d",
          "message": "`array_search()` finds a value the code already checked",
          "timestamp": "2026-11-28T14:29:04+01:00",
          "tree_id": "f98ed03504a4af73eb3be95902a6b3d3cbc55a6d",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/bb02c40fad2fc7f2fb8317d1b64b79c3859e191d"
        },
        "date": 1795875862729,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 3.976,
            "range": "± 0.056",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.035,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 4.408,
            "range": "± 0.032",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.793,
            "range": "± 0.065",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.192,
            "range": "± 0.025",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.519,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.042,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.048,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.134,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.213,
            "range": "± 0.032",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.066,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.297,
            "range": "± 0.024",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.069,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.026,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.034,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.149,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 7.38,
            "range": "± 0.094",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.619,
            "range": "± 0.058",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.273,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.582,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.049,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.041,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.867,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.149,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 5.098,
            "range": "± 0.035",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.833,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.125,
            "range": "± 0.022",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.046,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.046,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/callback_function",
            "value": 0.111,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/callback_method",
            "value": 0.063,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/config_name",
            "value": 0.051,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/entity_type_id",
            "value": 0.354,
            "range": "± 0.027",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/event_name",
            "value": 0.374,
            "range": "± 0.029",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/field_name",
            "value": 0.318,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_implementation",
            "value": 0.106,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_attribute",
            "value": 0.093,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_invoke_all",
            "value": 0.124,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/library_name",
            "value": 0.24,
            "range": "± 0.029",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/permission_name",
            "value": 0.414,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/plugin_id",
            "value": 0.14,
            "range": "± 0.023",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/render_element",
            "value": 0.152,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/route_name",
            "value": 0.245,
            "range": "± 0.028",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/service_id",
            "value": 0.161,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/theme_hook_name",
            "value": 0.078,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by",
            "value": 0.104,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by_multilevel",
            "value": 0.15,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by_named",
            "value": 0.109,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/key_by",
            "value": 0.172,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/key_by_callback",
            "value": 0.118,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/ordinary_method",
            "value": 0.08,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/pluck",
            "value": 0.173,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/pluck_named",
            "value": 0.091,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.133,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.049,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.027,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.082,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.062,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.096,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.269,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.347,
            "range": "± 0.032",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_php",
            "value": 0.311,
            "range": "± 0.029",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_twig",
            "value": 0.232,
            "range": "± 0.024",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/service_id_php",
            "value": 0.302,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/template_name_php",
            "value": 0.22,
            "range": "± 0.024",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/translation_key_php",
            "value": 0.371,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "tempest/attribute_completion",
            "value": 0.076,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "tempest/caller_edit_context",
            "value": 0.413,
            "range": "± 0.029",
            "unit": "ms"
          },
          {
            "name": "tempest/component_completion",
            "value": 0.174,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "tempest/component_definition",
            "value": 0.064,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "tempest/edit_100_loops",
            "value": 0.316,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "tempest/edit_10_loops",
            "value": 0.045,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "tempest/member_completion",
            "value": 0.153,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "tempest/view_path_completion",
            "value": 0.247,
            "range": "± 0.048",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_definition",
            "value": 0.098,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_add_action",
            "value": 0.838,
            "range": "± 0.047",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_apply_filters",
            "value": 0.769,
            "range": "± 0.029",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_get_post",
            "value": 0.051,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_global_wpdb",
            "value": 0.06,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "yii_completion/alias_name",
            "value": 0.025,
            "range": "± 0.001",
            "unit": "ms"
          },
          {
            "name": "yii_completion/asset_file",
            "value": 0.062,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_argument",
            "value": 0.04,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_key",
            "value": 0.037,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/form_field",
            "value": 0.28,
            "range": "± 0.026",
            "unit": "ms"
          },
          {
            "name": "yii_completion/hydration_map_key",
            "value": 0.319,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "yii_completion/message_id",
            "value": 0.131,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "yii_completion/params_key",
            "value": 0.035,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "yii_completion/query_column",
            "value": 0.134,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "yii_completion/query_table",
            "value": 0.088,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_attribute",
            "value": 0.057,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_column",
            "value": 0.098,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_relation",
            "value": 0.043,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_relation_path",
            "value": 0.086,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_argument",
            "value": 0.045,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name",
            "value": 0.144,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name_wrapper",
            "value": 0.145,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_parameter_key",
            "value": 0.18,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_php",
            "value": 0.111,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_template",
            "value": 0.06,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_parameter",
            "value": 0.201,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_path_php",
            "value": 0.086,
            "range": "± 0.01",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "committer": {
            "email": "anders@jenbo.dk",
            "name": "Anders Jenbo",
            "username": "AJenbo"
          },
          "distinct": true,
          "id": "6b7560f602f7656f29f61a9f92a7951f5fcb4c72",
          "message": "Diagnostics appear sooner",
          "timestamp": "2026-11-28T15:28:58+01:00",
          "tree_id": "71740112ec20d1c54c50ea8017257e3a0e14b95b",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/6b7560f602f7656f29f61a9f92a7951f5fcb4c72"
        },
        "date": 1795878604677,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 3.215,
            "range": "± 0.183",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.035,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 6.118,
            "range": "± 0.06",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.555,
            "range": "± 0.05",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.125,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.778,
            "range": "± 0.027",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.067,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.08,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.128,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.171,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.088,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.379,
            "range": "± 0.023",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.042,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.027,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.055,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.119,
            "range": "± 0.064",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 5.651,
            "range": "± 0.27",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.81,
            "range": "± 0.035",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.406,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.757,
            "range": "± 0.05",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.033,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.047,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 1.128,
            "range": "± 0.048",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.254,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 4.143,
            "range": "± 0.054",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 0.825,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.125,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.043,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.035,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/callback_function",
            "value": 0.173,
            "range": "± 0.025",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/callback_method",
            "value": 0.085,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/config_name",
            "value": 0.068,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/entity_type_id",
            "value": 0.326,
            "range": "± 0.029",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/event_name",
            "value": 0.418,
            "range": "± 0.028",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/field_name",
            "value": 0.418,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_implementation",
            "value": 0.093,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_attribute",
            "value": 0.062,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_invoke_all",
            "value": 0.129,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/library_name",
            "value": 0.27,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/permission_name",
            "value": 0.332,
            "range": "± 0.032",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/plugin_id",
            "value": 0.089,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/render_element",
            "value": 0.225,
            "range": "± 0.017",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/route_name",
            "value": 0.297,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/service_id",
            "value": 0.217,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/theme_hook_name",
            "value": 0.073,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by",
            "value": 0.141,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by_multilevel",
            "value": 0.196,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by_named",
            "value": 0.184,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/key_by",
            "value": 0.13,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/key_by_callback",
            "value": 0.117,
            "range": "± 0.021",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/ordinary_method",
            "value": 0.177,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/pluck",
            "value": 0.093,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/pluck_named",
            "value": 0.061,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.196,
            "range": "± 0.054",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.078,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.034,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.057,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.066,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.135,
            "range": "± 0.02",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.429,
            "range": "± 0.035",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.268,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_php",
            "value": 0.317,
            "range": "± 0.027",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_twig",
            "value": 0.268,
            "range": "± 0.022",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/service_id_php",
            "value": 0.242,
            "range": "± 0.027",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/template_name_php",
            "value": 0.149,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/translation_key_php",
            "value": 0.588,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "tempest/attribute_completion",
            "value": 0.093,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "tempest/caller_edit_context",
            "value": 0.573,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "tempest/component_completion",
            "value": 0.155,
            "range": "± 0.03",
            "unit": "ms"
          },
          {
            "name": "tempest/component_definition",
            "value": 0.057,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "tempest/edit_100_loops",
            "value": 0.409,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "tempest/edit_10_loops",
            "value": 0.072,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "tempest/member_completion",
            "value": 0.116,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "tempest/view_path_completion",
            "value": 0.319,
            "range": "± 0.058",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_definition",
            "value": 0.134,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_add_action",
            "value": 0.756,
            "range": "± 0.029",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_apply_filters",
            "value": 0.459,
            "range": "± 0.028",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_get_post",
            "value": 0.082,
            "range": "± 0.019",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_global_wpdb",
            "value": 0.086,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/alias_name",
            "value": 0.03,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/asset_file",
            "value": 0.052,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_argument",
            "value": 0.038,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_key",
            "value": 0.048,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "yii_completion/form_field",
            "value": 0.347,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "yii_completion/hydration_map_key",
            "value": 0.289,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/message_id",
            "value": 0.128,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "yii_completion/params_key",
            "value": 0.068,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/query_column",
            "value": 0.085,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "yii_completion/query_table",
            "value": 0.052,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_attribute",
            "value": 0.083,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_column",
            "value": 0.171,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_relation",
            "value": 0.077,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_relation_path",
            "value": 0.074,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_argument",
            "value": 0.042,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name",
            "value": 0.184,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name_wrapper",
            "value": 0.25,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_parameter_key",
            "value": 0.133,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_php",
            "value": 0.098,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_template",
            "value": 0.167,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_parameter",
            "value": 0.09,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_path_php",
            "value": 0.061,
            "range": "± 0.003",
            "unit": "ms"
          }
        ]
      },
      {
        "commit": {
          "author": {
            "email": "shuvro.nsu.cse@gmail.com",
            "name": "Shuvro Roy",
            "username": "shuvroroy"
          },
          "committer": {
            "email": "noreply@github.com",
            "name": "GitHub",
            "username": "web-flow"
          },
          "distinct": true,
          "id": "623374f35fda1af135dedc2f4b91af1980f46112",
          "message": "Diagnose unknown columns and relations in Eloquent queries",
          "timestamp": "2026-12-01T17:09:45+01:00",
          "tree_id": "e7af02cbfc8a193490786e8008245012a1d02521",
          "url": "https://github.com/shuvroroy/phpantom_lsp/commit/623374f35fda1af135dedc2f4b91af1980f46112"
        },
        "date": 1796141988926,
        "tool": "customSmallerIsBetter",
        "benches": [
          {
            "name": "cold_start_completion",
            "value": 3.508,
            "range": "± 0.117",
            "unit": "ms"
          },
          {
            "name": "completion_5_method_chain",
            "value": 0.043,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "completion_carbon_class",
            "value": 6.273,
            "range": "± 0.065",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/1000_classes",
            "value": 1.843,
            "range": "± 0.064",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/100_classes",
            "value": 0.193,
            "range": "± 0.018",
            "unit": "ms"
          },
          {
            "name": "completion_classmap_size/500_classes",
            "value": 0.783,
            "range": "± 0.026",
            "unit": "ms"
          },
          {
            "name": "completion_cross_file_type_hint",
            "value": 0.041,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_generics_and_mixins",
            "value": 0.081,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_10",
            "value": 0.129,
            "range": "± 0.02",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_20",
            "value": 0.209,
            "range": "± 0.03",
            "unit": "ms"
          },
          {
            "name": "completion_inheritance_depth/depth_5",
            "value": 0.086,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "completion_large_file",
            "value": 0.297,
            "range": "± 0.021",
            "unit": "ms"
          },
          {
            "name": "completion_short_file",
            "value": 0.034,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "completion_simple_class",
            "value": 0.038,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "completion_with_narrowing",
            "value": 0.052,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "completion_yii_deep_hierarchy",
            "value": 0.152,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_missing_methods",
            "value": 7.73,
            "range": "± 0.047",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_generic_objects",
            "value": 0.825,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/lots_of_new_objects",
            "value": 0.305,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "diagnostics/fixture/method_chain",
            "value": 0.765,
            "range": "± 0.033",
            "unit": "ms"
          },
          {
            "name": "goto_definition_method",
            "value": 0.04,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "hover_method_call",
            "value": 0.043,
            "range": "± 0.01",
            "unit": "ms"
          },
          {
            "name": "reparse_500_line_file",
            "value": 0.85,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/100_lines",
            "value": 0.153,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/2000_lines",
            "value": 4.353,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "update_ast_parse_time/500_lines",
            "value": 1.138,
            "range": "± 0.075",
            "unit": "ms"
          },
          {
            "name": "variable_completion/long",
            "value": 0.131,
            "range": "± 0.003",
            "unit": "ms"
          },
          {
            "name": "variable_completion/short",
            "value": 0.047,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "custom_builder_completion/custom_builder_deep_inheritance",
            "value": 0.055,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/callback_function",
            "value": 0.187,
            "range": "± 0.027",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/callback_method",
            "value": 0.055,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/config_name",
            "value": 0.066,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/entity_type_id",
            "value": 0.341,
            "range": "± 0.036",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/event_name",
            "value": 0.435,
            "range": "± 0.033",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/field_name",
            "value": 0.318,
            "range": "± 0.028",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_implementation",
            "value": 0.096,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_attribute",
            "value": 0.072,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/hook_name_invoke_all",
            "value": 0.202,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/library_name",
            "value": 0.291,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/permission_name",
            "value": 0.433,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/plugin_id",
            "value": 0.158,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/render_element",
            "value": 0.219,
            "range": "± 0.023",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/route_name",
            "value": 0.249,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/service_id",
            "value": 0.248,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "drupal_completion/theme_hook_name",
            "value": 0.07,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by",
            "value": 0.104,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by_multilevel",
            "value": 0.12,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/group_by_named",
            "value": 0.107,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/key_by",
            "value": 0.087,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/key_by_callback",
            "value": 0.223,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/ordinary_method",
            "value": 0.153,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/pluck",
            "value": 0.172,
            "range": "± 0.006",
            "unit": "ms"
          },
          {
            "name": "laravel_collection_property_completion/pluck_named",
            "value": 0.094,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_typing_sequence",
            "value": 0.224,
            "range": "± 0.053",
            "unit": "ms"
          },
          {
            "name": "laravel_completion/model_where_prefix",
            "value": 0.048,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/1",
            "value": 0.033,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cached_request/128",
            "value": 0.052,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/1",
            "value": 0.054,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "laravel_morph_column_completion/cold_confirmation/128",
            "value": 0.131,
            "range": "± 0.035",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/150",
            "value": 0.273,
            "range": "± 0.02",
            "unit": "ms"
          },
          {
            "name": "find_references/hierarchy_scan/50",
            "value": 0.18,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_php",
            "value": 0.458,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/route_name_twig",
            "value": 0.321,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/service_id_php",
            "value": 0.336,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/template_name_php",
            "value": 0.239,
            "range": "± 0.023",
            "unit": "ms"
          },
          {
            "name": "symfony_completion/translation_key_php",
            "value": 0.637,
            "range": "± 0.029",
            "unit": "ms"
          },
          {
            "name": "tempest/attribute_completion",
            "value": 0.064,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "tempest/caller_edit_context",
            "value": 0.595,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "tempest/component_completion",
            "value": 0.16,
            "range": "± 0.027",
            "unit": "ms"
          },
          {
            "name": "tempest/component_definition",
            "value": 0.064,
            "range": "± 0.009",
            "unit": "ms"
          },
          {
            "name": "tempest/edit_100_loops",
            "value": 0.332,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "tempest/edit_10_loops",
            "value": 0.045,
            "range": "± 0",
            "unit": "ms"
          },
          {
            "name": "tempest/member_completion",
            "value": 0.072,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "tempest/view_path_completion",
            "value": 0.353,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_definition",
            "value": 0.116,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_add_action",
            "value": 0.817,
            "range": "± 0.032",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/hook_name_apply_filters",
            "value": 0.757,
            "range": "± 0.031",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_get_post",
            "value": 0.079,
            "range": "± 0.021",
            "unit": "ms"
          },
          {
            "name": "wordpress_completion/stub_member_global_wpdb",
            "value": 0.056,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/alias_name",
            "value": 0.032,
            "range": "± 0.002",
            "unit": "ms"
          },
          {
            "name": "yii_completion/asset_file",
            "value": 0.05,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_argument",
            "value": 0.039,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "yii_completion/definition_key",
            "value": 0.048,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "yii_completion/form_field",
            "value": 0.291,
            "range": "± 0.027",
            "unit": "ms"
          },
          {
            "name": "yii_completion/hydration_map_key",
            "value": 0.252,
            "range": "± 0.027",
            "unit": "ms"
          },
          {
            "name": "yii_completion/message_id",
            "value": 0.226,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/params_key",
            "value": 0.058,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/query_column",
            "value": 0.135,
            "range": "± 0.005",
            "unit": "ms"
          },
          {
            "name": "yii_completion/query_table",
            "value": 0.088,
            "range": "± 0.015",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_attribute",
            "value": 0.062,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_column",
            "value": 0.128,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_relation",
            "value": 0.079,
            "range": "± 0.004",
            "unit": "ms"
          },
          {
            "name": "yii_completion/record_relation_path",
            "value": 0.075,
            "range": "± 0.011",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_argument",
            "value": 0.047,
            "range": "± 0.008",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name",
            "value": 0.107,
            "range": "± 0.016",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_name_wrapper",
            "value": 0.149,
            "range": "± 0.014",
            "unit": "ms"
          },
          {
            "name": "yii_completion/route_parameter_key",
            "value": 0.094,
            "range": "± 0.013",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_php",
            "value": 0.234,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_name_template",
            "value": 0.122,
            "range": "± 0.007",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_parameter",
            "value": 0.2,
            "range": "± 0.012",
            "unit": "ms"
          },
          {
            "name": "yii_completion/view_path_php",
            "value": 0.081,
            "range": "± 0.013",
            "unit": "ms"
          }
        ]
      }
    ]
  }
}